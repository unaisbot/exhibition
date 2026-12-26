/*
  PTERO-QUIZ Firebase configuration
  1. Create a Firebase project at https://console.firebase.google.com/
  2. Add a Web App and paste its config below.
  3. Create a Cloud Firestore database.
  Firebase web config is public by design. Protect your database with the rules
  in firestore.rules; never put service-account credentials in this file.
*/
window.PTERO_FIREBASE_CONFIG = {
  apiKey: "PASTE_YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_FIREBASE_APP_ID"
};
