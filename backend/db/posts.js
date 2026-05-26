import { collection, doc, getDoc, getDocs, query, serverTimestamp, updateDoc, where } from 'firebase/firestore';
import db from '../firebase.js';

const fetchAllPosts = async () => {
  const querySnapshot = await getDocs(collection(db, 'posts'));
  return querySnapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
};

const fetchPostById = async (id) => {
  const postSnapshot = await getDoc(doc(db, 'posts', id));

  if (!postSnapshot.exists()) {
    return null;
  }

  return {
    id: postSnapshot.id,
    ...postSnapshot.data(),
  };
};

const fetchPostByUser = async (user_id) => {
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

const updatePost = async (id, input) => {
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

module.exports = {
  fetchAllPosts,
  fetchPostById,
  fetchPostByUser,
  updatePost,
};
