
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyDYHYEcTASdMC4PeZvL7liePV_qZLy1zFM",
  authDomain: "contact-form-website-c2f98.firebaseapp.com",
  projectId: "contact-form-website-c2f98",
  storageBucket: "contact-form-website-c2f98.firebasestorage.app",
  messagingSenderId: "131933004671",
  appId: "1:131933004671:web:9949af31fae7a54652304a",
  measurementId: "G-XPNC8R2HXB"
};


const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);


export { app, db, analytics };