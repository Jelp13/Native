import { collection, addDoc, deleteDoc, doc, getDocs } from "firebase/firestore";
import { db } from "../firebaseConfig";

const FAVORITES_COLLECTION = "favorites";

export const addToFavorites = async (anime: any) => {
  try {
    await addDoc(collection(db, FAVORITES_COLLECTION), {
      title: anime.title,
      image: anime.image,
      rating: anime.rating || "N/A",
      createdAt: new Date(),
    });
    console.log("✅ Añadido a favoritos");
  } catch (error) {
    console.error("❌ Error añadiendo favorito:", error);
  }
};

export const getFavorites = async () => {
  try {
    const snapshot = await getDocs(collection(db, FAVORITES_COLLECTION));
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("❌ Error obteniendo favoritos:", error);
    return [];
  }
};

export const removeFavorite = async (id: string) => {
  try {
    await deleteDoc(doc(db, FAVORITES_COLLECTION, id));
    console.log("✅ Eliminado de favoritos");
  } catch (error) {
    console.error("❌ Error eliminando favorito:", error);
  }
};