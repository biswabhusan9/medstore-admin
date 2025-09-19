import { db } from "../../firebase";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";

const slidesRef = collection(db, "slides");

// Add
export const addSlide = async (data) => {
  return await addDoc(slidesRef, {
    ...data,
    createdAt: serverTimestamp(),
  });
};

// Update
export const updateSlide = async (id, data) => {
  return await updateDoc(doc(db, "slides", id), data);
};

// Delete
export const deleteSlide = async (id) => {
  return await deleteDoc(doc(db, "slides", id));
};

// Get all with realtime updates
export const getSlides = (callback) => {
  return onSnapshot(slidesRef, (snapshot) => {
    callback(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  });
};

// Get one
export const getSlide = async (id) => {
  const snap = await getDoc(doc(db, "slides", id));
  return snap.exists() ? snap.data() : null;
};
