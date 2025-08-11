import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-auth.js";

const firebaseConfig = {


 apiKey: "AIzaSyCqDrOIxQqWMOqjL5CK3iM6SOjTO_eeo7w",
    authDomain: "database-2abeb.firebaseapp.com",
    projectId: "database-2abeb",
    storageBucket: "database-2abeb.firebasestorage.app",
    messagingSenderId: "506664056838",
    appId: "1:506664056838:web:9f6cf1a539f11e506e6b87",
    measurementId: "G-33VBF91SDS"
  };
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


const sbtn = document.querySelector('#sbtn');
const lbtn = document.querySelector('#lbtn');

if (sbtn) {
    sbtn.addEventListener('click', () => {
        const email = document.querySelector('#semail').value.trim();
        const pass = document.querySelector('#spass').value.trim();
        createUserWithEmailAndPassword(auth, email, pass)
            .then(userCredential => {
                Swal.fire({
                    icon: 'success',
                    title: 'Signup Successful',
                    text: `Welcome, ${userCredential.user.email}!`,
                });
            })
            .catch(error => {
                Swal.fire({
                    icon: 'error',
                    title: 'Signup Failed',
                    text: error.message,
                });
            });
    });
}

if (lbtn) {
    lbtn.addEventListener('click', () => {
        const email = document.querySelector('#lemail').value.trim();
        const pass = document.querySelector('#lpass').value.trim();
        signInWithEmailAndPassword(auth, email, pass)
            .then(userCredential => {
                Swal.fire({
                    icon: 'success',
                    title: 'Login Successful',
                    text: `Welcome back, ${userCredential.user.email}!`,
                    timer: 1500,
                    showConfirmButton: false
                }).then(() => {
                    location.href = "dashboard.html";
                });
            })
            .catch(error => {
                Swal.fire({
                    icon: 'error',
                    title: 'Login Failed',
                    text: error.message,
                });
            });

    });
}