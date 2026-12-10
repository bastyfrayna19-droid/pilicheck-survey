// Connection to Firebase (Firestore database + Google sign-in), shared by the survey and the results page.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, doc, setDoc, getDoc, getDocs, deleteDoc, updateDoc, collection, onSnapshot, writeBatch, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, signOut as fbSignOut, onAuthStateChanged }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { firebaseConfig, OWNER_EMAIL } from "./firebase-config.js?v=20261211-2";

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

export const normEmail = e => String(e || "").trim().toLowerCase();

export const isOwnerUser = u =>
  !!u && u.emailVerified && normEmail(u.email) === normEmail(OWNER_EMAIL);

/** True if this signed-in user is the owner or is on the admin list (checked by the database rules). */
export async function checkAccess(u) {
  if (!u || !u.emailVerified) return false;
  if (isOwnerUser(u)) return true;
  if (!configured) return false;
  try {
    const snap = await getDoc(doc(db, "admins", normEmail(u.email)));
    return snap.exists();
  } catch {
    return false;                               // non-admins are refused by the rules
  }
}

/** Admins only. */
export async function listAdmins() {
  need();
  const snap = await getDocs(collection(db, "admins"));
  return snap.docs.map(d => d.data()).sort((a, b) => a.email.localeCompare(b.email));
}

export async function addAdmin(email, addedBy) {
  need();
  const e = normEmail(email);
  await setDoc(doc(db, "admins", e), { email: e, addedBy: normEmail(addedBy), addedAt: new Date().toISOString() });
}

export async function removeAdmin(email) {
  need();
  await deleteDoc(doc(db, "admins", normEmail(email)));
}

/** Save one survey response. The document id is the response id, so a retry never creates a duplicate. */
export async function saveResponse(row) {
  need();
  await setDoc(doc(db, "responses", row.id), row);
}

/** Admins only (enforced by firestore.rules). Newest first. */
export async function listResponses() {
  need();
  const snap = await getDocs(collection(db, "responses"));
  return snap.docs.map(d => d.data()).sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
}

/** Admins only. Use for removing test responses. */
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

/** Fresh sign-in token, sent to the assistant's helper server so it can check admin access. */
export async function getIdToken() {
  return auth && auth.currentUser ? auth.currentUser.getIdToken() : null;
}

/* ---------- shared checklist (admins only, enforced by firestore.rules) ---------- */
const stamp = by => ({ updatedBy: normEmail(by), updatedAt: new Date().toISOString() });

export function watchChecklist(onItems, onError) {
  need();
  return onSnapshot(collection(db, "checklist"),
    snap => onItems(snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => a.order - b.order)),
    onError);
}

export async function addChecklistItem({ section, text, order }, by) {
  need();
  await setDoc(doc(collection(db, "checklist")), { section, text, done: false, order, ...stamp(by) });
}

export async function updateChecklistItem(id, fields, by) {
  need();
  await updateDoc(doc(db, "checklist", id), { ...fields, ...stamp(by) });
}

export async function deleteChecklistItem(id) {
  need();
  await deleteDoc(doc(db, "checklist", id));
}

/* ---------- who's viewing the dashboard (admins only) ---------- */
export async function heartbeat(user, tab) {
  need();
  const e = normEmail(user.email);
  await setDoc(doc(db, "presence", e), {
    email: e, name: String(user.displayName || "").slice(0, 80), photo: String(user.photoURL || "").slice(0, 500),
    tab: String(tab || "overview").slice(0, 20), lastSeen: serverTimestamp(),
  });
}

export async function leavePresence(user) {
  need();
  await deleteDoc(doc(db, "presence", normEmail(user.email)));
}

export function watchPresence(onList, onError) {
  need();
  return onSnapshot(collection(db, "presence"), snap => onList(snap.docs.map(d => d.data())), onError);
}

/* ---------- which Google Doc is the paper (admins only) ---------- */
export function watchPaperSetting(onValue, onError) {
  need();
  return onSnapshot(doc(db, "settings", "paper"), snap => onValue(snap.exists() ? snap.data() : null), onError);
}

export async function setPaperSetting({ docId, url, title }, by) {
  need();
  await setDoc(doc(db, "settings", "paper"), { docId, url, title: String(title || "").slice(0, 200), ...stamp(by) });
}

/** Loads the starter checklist. Fixed ids, so two admins doing it at once creates no duplicates. */
export async function seedChecklist(items, by) {
  need();
  const batch = writeBatch(db);
  items.forEach(it => batch.set(doc(db, "checklist", it.id),
    { section: it.section, text: it.text, done: !!it.done, order: it.order, ...stamp(by) }));
  await batch.commit();
}
