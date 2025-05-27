import { NextResponse } from 'next/server';
import { db } from '@/service/firebase';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from 'firebase/firestore';

export async function GET() {
    try {
        const categoriesRef = collection(db, 'categories');
        const querySnapshot = await getDocs(categoriesRef);
        const categories = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return NextResponse.json(categories);
    } catch (error) {
        return NextResponse.json(
            { message: 'Error fetching categories', error },
            { status: 500 }
        );
    }
}

export async function POST(request) {
    try {
        const categoriesRef = collection(db, 'categories');
        const newCategory = await request.json();
        const docRef = await addDoc(categoriesRef, newCategory);
        return NextResponse.json(
            { id: docRef.id, ...newCategory },
            { status: 201 }
        );
    } catch (error) {
        return NextResponse.json(
            { message: 'Error adding category', error },
            { status: 500 }
        );
    }
}

export async function PUT(request) {
    try {
        const categoriesRef = collection(db, 'categories');
        const { id, ...updatedCategory } = await request.json();
        const categoryDoc = doc(categoriesRef, id);
        await updateDoc(categoryDoc, updatedCategory);
        return NextResponse.json({ id, ...updatedCategory });
    } catch (error) {
        return NextResponse.json(
            { message: 'Error updating category', error },
            { status: 500 }
        );
    }
}

export async function DELETE(request) {
    try {
        const categoriesRef = collection(db, 'categories');
        const { id } = await request.json();
        const categoryDoc = doc(categoriesRef, id);
        await deleteDoc(categoryDoc);
        return NextResponse.json({ message: 'Category deleted successfully' });
    } catch (error) {
        return NextResponse.json(
            { message: 'Error deleting category', error },
            { status: 500 }
        );
    }
} 