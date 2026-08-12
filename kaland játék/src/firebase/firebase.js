// Import the functions you need from the SDKs you need

import { initializeApp } from "firebase/app";

// TODO: Add SDKs for Firebase products that you want to use

// https://firebase.google.com/docs/web/setup#available-libraries


// Your web app's Firebase configuration

const firebaseConfig = {

  apiKey: "AIzaSyBF1TO0p98zZOkofHacGJOYJZXadIlbli0",

  authDomain: "negyes-fogat-game.firebaseapp.com",

  databaseURL: "https://negyes-fogat-game-default-rtdb.europe-west1.firebasedatabase.app",

  projectId: "negyes-fogat-game",

  storageBucket: "negyes-fogat-game.firebasestorage.app",

  messagingSenderId: "810937290871",

  appId: "1:810937290871:web:ead89f897b8b3362a1b672"

};


// Initialize Firebase

const app = initializeApp(firebaseConfig);

export default app;