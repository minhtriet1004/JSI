  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAN4QcR5F1toaEGWaukIG4YOLvXM_p61S8",
    authDomain: "jsi38-a3ecf.firebaseapp.com",
    projectId: "jsi38-a3ecf",
    storageBucket: "jsi38-a3ecf.firebasestorage.app",
    messagingSenderId: "226140094482",
    appId: "1:226140094482:web:21eddd5db407ac3d2718cb",
    measurementId: "G-MC6MBSFBY6"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
export {app};