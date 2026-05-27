import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, serverTimestamp, updateDoc, where } from 'firebase/firestore';
import db from '../firebase.js';

export const fetchAllPosts = async () => {
  const querySnapshot = await getDocs(collection(db, 'posts'));
  console.log("0")
  console.log(querySnapshot)
  return querySnapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
};

export const createPost = async (postData) => {
  const docRef = await addDoc(collection(db, 'posts'), {
    content: postData.content,
    name: postData.name,
    likes: 0, // New posts start with 0 likes
    recent_edit: serverTimestamp(),
  });
  
  return docRef.id;
};

export const fetchPostByUser = async (username) => {
  const postsRef = collection(db, 'posts');
  const q = query(postsRef, where('name', '==', username));
  const querySnapshot = await getDocs(q);
  
  return querySnapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
};

export const updatePost = async (postId, newContent) => {
  const postRef = doc(db, 'posts', postId);
  await updateDoc(postRef, {
    content: newContent,
    recent_edit: serverTimestamp()
  });
};

export const deletePost = async (postId) => {
  const postRef = doc(db, 'posts', postId);
  await deleteDoc(postRef);
};


///
/*
export const fetchPostById = async (id) => {
  const postSnapshot = await getDoc(doc(db, 'posts', id));

  if (!postSnapshot.exists()) {
    return null;
  }

  return {
    id: postSnapshot.id,
    ...postSnapshot.data(),
  };
};

export const fetchPostByUser = async (user_id) => {
  const postRef = collection(db, 'posts');
  const userQuery = query(postRef, where('user', '==', user_id));
  const querySnapshot = await getDocs(userQuery);

  if (querySnapshot.empty) {
    return [];
  }

  return querySnapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
};

export const updatePost = async (id, input) => {
  const postRef = doc(db, 'posts', id);
  const postSnapshot = await getDoc(postRef);

  if (!postSnapshot.exists()) {
    return null;
  }

  await updateDoc(postRef, {
    content: input,
    recent_edit: serverTimestamp(),
  });

  return fetchPostById(id);
};
*/