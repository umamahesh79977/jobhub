import { getFirestore, collection, addDoc, getDocs, query, where, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js";
import { app } from './firebase-config.js';

const db = getFirestore(app);

export async function postJob(jobData) {
  try {
    const docRef = await addDoc(collection(db, 'jobs'), {
      ...jobData,
      createdAt: serverTimestamp(),
      status: 'active'
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('postJob error', error);
    return { success: false, error: error.message };
  }
}

export async function getJobs(filters = {}) {
  try {
    let colRef = collection(db, 'jobs');
    let q = query(colRef, orderBy('createdAt', 'desc'));

    // Note: Firestore compound queries require composite indexes for multiple where clauses.
    if (filters.location) {
      q = query(q, where('location', '==', filters.location));
    }
    if (filters.jobType) {
      q = query(q, where('jobType', '==', filters.jobType));
    }

    const snap = await getDocs(q);
    const jobs = [];
    snap.forEach(doc => jobs.push({ id: doc.id, ...doc.data() }));
    return { success: true, data: jobs };
  } catch (error) {
    console.error('getJobs error', error);
    return { success: false, error: error.message };
  }
}

export async function submitContactForm(formData) {
  try {
    const docRef = await addDoc(collection(db, 'contactSubmissions'), {
      ...formData,
      submittedAt: serverTimestamp(),
      status: 'new'
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('submitContactForm error', error);
    return { success: false, error: error.message };
  }
}

export async function createUserProfile(userData) {
  try {
    const docRef = await addDoc(collection(db, 'users'), {
      ...userData,
      createdAt: serverTimestamp(),
      status: 'active'
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('createUserProfile error', error);
    return { success: false, error: error.message };
  }
}
