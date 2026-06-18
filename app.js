import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";

// Configuration Firebase récupérée à l'étape A
const firebaseConfig = {
  apiKey: "VOTRE_API_KEY",
  authDomain: "tp-cloud-m1.firebaseapp.com",
  projectId: "tp-cloud-m1",
  storageBucket: "tp-cloud-m1.appspot.com",
  messagingSenderId: "XXXXX",
  appId: "XXXXX",
};

// Initialisation de Firebase et Firestore[cite: 1]
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const colRef = collection(db, "messages");

// 1. AJOUT DE DONNÉES (Écriture dans le Cloud)[cite: 1]
const form = document.getElementById("message-form");
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const user = document.getElementById("username").value;
  const text = document.getElementById("message-text").value;

  try {
    await addDoc(colRef, {
      name: user,
      content: text,
      timestamp: serverTimestamp(), // Heure du serveur pour la cohérence
    });
    form.reset();
  } catch (error) {
    console.error("Erreur d'ajout : ", error);
  }
});

// 2. LECTURE EN TEMPS RÉEL (Synchronisation Cloud)[cite: 1]
const listContainer = document.getElementById("messages-list");
const q = query(colRef, orderBy("timestamp", "desc"));

onSnapshot(q, (snapshot) => {
  listContainer.innerHTML = ""; // Vider la liste avant mise à jour
  snapshot.docs.forEach((doc) => {
    const data = doc.data();
    const div = document.createElement("div");
    div.className = "message-item";
    div.innerHTML = `<strong>${data.name}</strong> : ${data.content}`;
    listContainer.appendChild(div);
  });
});
