// Connection to Firebase (Firestore database + Google sign-in), shared by the survey and the results page.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, doc, setDoc, getDocs, deleteDoc, collection } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, signOut as fbSignOut, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { firebaseConfig, OWNER_EMAIL } from "./firebase-config.js";

export { OWNER_EMAIL };
export const configured = Boolean(firebaseConfig.apiKey) && !String(firebaseConfig.apiKey).startsWith("PASTE");

let db = null, auth = null;
if (configured) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
}

function need() {
  if (!configured) throw new Error("Firebase is not set up yet. Fill in firebase-config.js.");
}

export const isOwnerUser = u =>
  !!u && u.emailVerified && String(u.email || "").toLowerCase() === OWNER_EMAIL.toLowerCase();

/** Save one survey response. The document id is the response id, so a retry never creates a duplicate. */
export async function saveResponse(row) {
  need();
  await setDoc(doc(db, "responses", row.id), row);
}

/** Owner only (enforced by firestore.rules). Newest first. */
export async function listResponses() {
  need();
  const snap = await getDocs(collection(db, "responses"));
  return snap.docs.map(d => d.data()).sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
}

/** Owner only. Use for removing test responses. */
export async function deleteResponse(id) {
  need();
  await deleteDoc(doc(db, "responses", id));
}

export function watchUser(cb) {
  if (!configured) { cb(null); return () => {}; }
  return onAuthStateChanged(auth, cb);
}

export async function signIn() {
  need();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account", login_hint: OWNER_EMAIL });
  try {
    await signInWithPopup(auth, provider);
  } catch (e) {
    if (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment") {
      await signInWithRedirect(auth, provider);
    } else {
      throw e;
    }
  }
}

export const signOut = () => (configured ? fbSignOut(auth) : Promise.resolve());
