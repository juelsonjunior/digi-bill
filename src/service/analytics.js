import { db } from "./firebase";
import { collection, doc, getDoc, setDoc, updateDoc, increment, serverTimestamp } from "firebase/firestore";

// Função para registrar uma nova visita
export const recordVisit = async () => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const analyticsRef = doc(db, "analytics", "visitors");
    const analyticsDoc = await getDoc(analyticsRef);

    if (!analyticsDoc.exists()) {
      // Se não existir, cria um novo documento
      await setDoc(analyticsRef, {
        totalVisits: 1,
        dailyVisits: {
          [today]: 1
        },
        lastUpdated: serverTimestamp()
      });
    } else {
      // Se existir, atualiza o documento
      await updateDoc(analyticsRef, {
        totalVisits: increment(1),
        [`dailyVisits.${today}`]: increment(1),
        lastUpdated: serverTimestamp()
      });
    }
  } catch (error) {
    console.error("Erro ao registrar visita:", error);
  }
};

// Função para obter estatísticas de visitantes
export const getVisitorStats = async () => {
  try {
    const analyticsRef = doc(db, "analytics", "visitors");
    const analyticsDoc = await getDoc(analyticsRef);

    if (!analyticsDoc.exists()) {
      return {
        totalVisits: 0,
        dailyVisits: {},
        lastUpdated: null
      };
    }

    return analyticsDoc.data();
  } catch (error) {
    console.error("Erro ao obter estatísticas de visitantes:", error);
    return {
      totalVisits: 0,
      dailyVisits: {},
      lastUpdated: null
    };
  }
}; 