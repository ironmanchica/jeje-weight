import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD8pIWLRFgLuQZknQkiw5JMjvWTNSA9wCU",
  authDomain: "jeje-weight.firebaseapp.com",
  projectId: "jeje-weight",
  storageBucket: "jeje-weight.firebasestorage.app",
  messagingSenderId: "837222846609",
  appId: "1:837222846609:web:c81062c0eaa921f8cdef30"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);