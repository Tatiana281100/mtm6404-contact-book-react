// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDebC-po_7W-VyiyrC03inIOugyYgtttnw",
    authDomain: "mtm6404-contact-book-rugg.firebaseapp.com",
    projectId: "mtm6404-contact-book-rugg",
    storageBucket: "mtm6404-contact-book-rugg.firebasestorage.app",
    messagingSenderId: "885124820746",
    appId: "1:885124820746:web:35ba915828cae9ca8814f3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app)

export default db