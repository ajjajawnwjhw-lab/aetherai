// ── Firebase Configuration ─────────────────────────────────────
// INSTRUÇÕES:
// 1. Acesse https://console.firebase.google.com
// 2. Crie um projeto (ex: "aetherai")
// 3. Vá em "Authentication" → "Sign-in method" → ative "Google" e "Email/Password"
// 4. Vá em "Project Settings" → "Your apps" → adicione um Web App
// 5. Copie o firebaseConfig e cole aqui substituindo os valores abaixo
// 6. Em "Authentication" → "Settings" → "Authorized domains" → adicione "localhost"

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// ⚠️ SUBSTITUA com suas credenciais do Firebase Console
const firebaseConfig = {
  apiKey:            "COLE_AQUI",
  authDomain:        "COLE_AQUI.firebaseapp.com",
  projectId:         "COLE_AQUI",
  storageBucket:     "COLE_AQUI.appspot.com",
  messagingSenderId: "COLE_AQUI",
  appId:             "COLE_AQUI"
};

const app      = initializeApp(firebaseConfig);
const auth     = getAuth(app);
const provider = new GoogleAuthProvider();
provider.addScope('email');
provider.addScope('profile');

// Expose to window so app.js can use it
window._firebaseAuth     = auth;
window._googleProvider   = provider;
window._firebaseSignInWithPopup          = signInWithPopup;
window._firebaseSignInWithEmail          = signInWithEmailAndPassword;
window._firebaseCreateUserWithEmail      = createUserWithEmailAndPassword;
window._firebaseSignOut                  = signOut;
window._firebaseOnAuthStateChanged       = onAuthStateChanged;

console.log('[AetherAI] Firebase initialized');
