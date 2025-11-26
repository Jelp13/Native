import { useLocalSearchParams } from "expo-router";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import { addToFavorites } from "../hooks/useFavorites";

export default function DetailsScreen() {
  const { title, image, synopsis } = useLocalSearchParams();

  const handleAddToFavorites = async () => {
    try {
      await addToFavorites({
        title: title as string,
        image: image as string,
        rating: "N/A",
      });
      Alert.alert("Éxito", "Anime añadido a favoritos");
    } catch (error) {
      Alert.alert("Error", "No se pudo agregar a favoritos");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: image as string }} style={styles.image} />

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.section}>Descripción</Text>

      <Text style={styles.synopsis}>
        {synopsis ? synopsis : "Sin descripción disponible."}
      </Text>

      <TouchableOpacity style={styles.favoriteButton} onPress={handleAddToFavorites}>
        <Text style={styles.favoriteButtonText}>❤️ Agregar a Favoritos</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#111", 
    padding: 15 
  },
  image: { 
    width: "100%", 
    height: 350, 
    borderRadius: 12 
  },
  title: { 
    color: "#fff", 
    fontSize: 26, 
    fontWeight: "bold", 
    marginTop: 15 
  },
  section: { 
    color: "#bbb", 
    fontSize: 18, 
    marginTop: 20 
  },
  synopsis: { 
    color: "#ddd", 
    marginTop: 10, 
    lineHeight: 22,
    marginBottom: 20
  },
  favoriteButton: {
    backgroundColor: "#5A00FF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  favoriteButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});