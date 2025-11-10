// Import Firebase modules
import { getFirestore, collection, addDoc, getDocs, query, where, orderBy } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { app } from './firebase-config.js';

// Initialize Firestore
const db = getFirestore(app);

// Job Operations
export async function postJob(jobData) {
    try {
        const docRef = await addDoc(collection(db, "jobs"), {
            ...jobData,
            createdAt: new Date(),
            status: 'active'
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error("Error posting job: ", error);
        return { success: false, error: error.message };
    }
}

export async function getJobs(filters = {}) {
    try {
        let q = collection(db, "jobs");
        
        // Apply filters
        if (filters.location) {
            q = query(q, where("location", "==", filters.location));
        }
        if (filters.jobType) {
            q = query(q, where("jobType", "==", filters.jobType));
        }
        if (filters.branch) {
            q = query(q, where("branch", "==", filters.branch));
        }
        
        // Always order by creation date
        q = query(q, orderBy("createdAt", "desc"));
        
        const querySnapshot = await getDocs(q);
        const jobs = [];
        querySnapshot.forEach((doc) => {
            jobs.push({ id: doc.id, ...doc.data() });
        });
        return { success: true, data: jobs };
    } catch (error) {
        console.error("Error getting jobs: ", error);
        return { success: false, error: error.message };
    }
}

// Contact Form Operations
export async function submitContactForm(formData) {
    try {
        const docRef = await addDoc(collection(db, "contactSubmissions"), {
            ...formData,
            submittedAt: new Date(),
            status: 'new'
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error("Error submitting contact form: ", error);
        return { success: false, error: error.message };
    }
}

// Company Profile Operations
export async function createCompanyProfile(companyData) {
    try {
        const docRef = await addDoc(collection(db, "companies"), {
            ...companyData,
            createdAt: new Date(),
            status: 'active'
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error("Error creating company profile: ", error);
        return { success: false, error: error.message };
    }
}

// User Profile Operations
export async function createUserProfile(userData) {
    try {
        const docRef = await addDoc(collection(db, "users"), {
            ...userData,
            createdAt: new Date(),
            status: 'active'
        });
        return { success: true, id: docRef.id };
    } catch (error) {
        console.error("Error creating user profile: ", error);
        return { success: false, error: error.message };
    }
}