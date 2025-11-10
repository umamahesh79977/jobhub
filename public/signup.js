import { getAuth, createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";
import { app } from './firebase-config.js';
import { createUserProfile } from './db.js';

const auth = getAuth(app);

const form = document.getElementById('signupForm');
const submitBtn = document.getElementById('submitBtn');

function showMessage(msg) {
  alert(msg);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;

  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const email = document.getElementById('email').value.trim();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const role = document.getElementById('role').value;

  if (!firstName || !lastName || !email || !username || !password || !confirmPassword || !role) {
    showMessage('Please fill all required fields');
    submitBtn.disabled = false;
    return;
  }

  if (password !== confirmPassword) {
    showMessage('Passwords do not match');
    submitBtn.disabled = false;
    return;
  }

  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    // set display name
    await updateProfile(userCred.user, { displayName: username });
    // Create profile in Firestore
    await createUserProfile({ uid: userCred.user.uid, email, username, firstName, lastName, role });
    // Send verification email
    await sendEmailVerification(userCred.user);

    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';
  } catch (err) {
    console.error('Signup error', err);
    showMessage(err.message || 'Error creating account');
  } finally {
    submitBtn.disabled = false;
  }
});
