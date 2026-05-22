// FIREBASE IMPORTS

import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {

getAuth,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

/* FIREBASE CONFIG */

const firebaseConfig = {

  apiKey: "AIzaSyD-m6-jic8E2Ji7o6VQ6wWSebjezFP_g3I",

  authDomain: "manus-39eff.firebaseapp.com",

  projectId: "manus-39eff",

  storageBucket: "manus-39eff.firebasestorage.app",

  messagingSenderId: "900537922706",

  appId: "1:900537922706:web:99088d1c006db824f6224b"

};

/* INITIALIZE FIREBASE */

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

/* GET HTML ELEMENTS */

const email =
document.getElementById("email");

const password =
document.getElementById("password");

const loginBtn =
document.getElementById("loginBtn");

const signupBtn =
document.getElementById("signupBtn");

const logoutBtn =
document.getElementById("logoutBtn");

/* SIGN UP SYSTEM */

if(signupBtn){

signupBtn.onclick = () => {

  createUserWithEmailAndPassword(
    auth,
    email.value,
    password.value
  )

  .then(() => {

    alert("Account Created Successfully ✨");

  })

  .catch((error) => {

    alert(error.message);

  });

};

}

/* LOGIN SYSTEM */

if(loginBtn){

loginBtn.onclick = () => {

  signInWithEmailAndPassword(
    auth,
    email.value,
    password.value
  )

  .then(() => {

    alert("Welcome To MANUS ✨");

    window.location.href = "index.html";

  })

  .catch((error) => {

    alert(error.message);

  });

};

}

/* LOGOUT SYSTEM */

if(logoutBtn){

logoutBtn.onclick = () => {

  signOut(auth)

  .then(() => {

    alert("Logged Out Successfully");

    window.location.href = "login.html";

  })

  .catch((error) => {

    alert(error.message);

  });

};

}