import { db } from '@/service/firebase';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';

export default async function handler(req, res) {
  const categoriesRef = collection(db, 'categories');

  switch (req.method) {
    case 'GET':
      try {
        const querySnapshot = await getDocs(categoriesRef);
        const categories = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.status(200).json(categories);
      } catch (error) {
        res.status(500).json({ message: 'Error fetching categories', error });
      }
      break;
    case 'POST':
      try {
        const newCategory = req.body;
        const docRef = await addDoc(categoriesRef, newCategory);
        res.status(201).json({ id: docRef.id, ...newCategory });
      } catch (error) {
        res.status(500).json({ message: 'Error adding category', error });
      }
      break;
    case 'PUT':
      try {
        const { id, ...updatedCategory } = req.body;
        const categoryDoc = doc(categoriesRef, id);
        await updateDoc(categoryDoc, updatedCategory);
        res.status(200).json({ id, ...updatedCategory });
      } catch (error) {
        res.status(500).json({ message: 'Error updating category', error });
      }
      break;
    case 'DELETE':
      try {
        const { id } = req.body;
        const categoryDoc = doc(categoriesRef, id);
        await deleteDoc(categoryDoc);
        res.status(200).json({ message: 'Category deleted successfully' });
      } catch (error) {
        res.status(500).json({ message: 'Error deleting category', error });
      }
      break;
    default:
      res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
  }
} 