import { db } from "../../firebase";
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, getDoc, serverTimestamp } from "firebase/firestore";


const categoriesRef = collection(db, "categories");


export const addCategory = async (data) => {
return await addDoc(categoriesRef, { ...data, createdAt: serverTimestamp() });
};


export const updateCategory = async (id, data) => {
return await updateDoc(doc(db, "categories", id), data);
};


export const deleteCategory = async (id) => {
return await deleteDoc(doc(db, "categories", id));
};


export const getCategories = (callback) => {
return onSnapshot(categoriesRef, (snapshot) => {
callback(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
});
};


export const getCategory = async (id) => {
const snap = await getDoc(doc(db, "categories", id));
return snap.exists() ? snap.data() : null;
};