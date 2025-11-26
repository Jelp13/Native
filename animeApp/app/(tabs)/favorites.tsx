import { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { getFavorites, removeFavorite } from "../../hooks/useFavorites";

export default function Favorites() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    setLoading(true);
    const data = await getFavorites();
    setFavorites(data);
    setLoading(false);
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleRemove = async (id: string) => {
    await removeFavorite(id);
    loadFavorites();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loadingText}>Cargando favoritos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⭐ Tus Favoritos</Text>

      {favorites.length === 0 ? (
        <Text style={styles.empty}>No tienes favoritos aún.</Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />

              <View style={styles.info}>
                <Text style={styles.animeTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={styles.rating}>⭐ {item.rating}</Text>

                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => handleRemove(item.id)}
                >
                  <Text style={styles.removeText}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 15,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "white",
    marginTop: 10,
    fontSize: 16,
  },
  title: {
    fontSize: 26,
    color: "white",
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  empty: {
    color: "#aaa",
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
  },
  card: {
    backgroundColor: "#1f1f1f",
    marginBottom: 15,
    padding: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  image: {
    width: 80,
    height: 120,
    borderRadius: 8,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  animeTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  rating: {
    color: "gray",
    marginTop: 5,
  },
  removeBtn: {
    marginTop: 10,
    backgroundColor: "#d32f2f",
    padding: 8,
    borderRadius: 6,
    width: 100,
  },
  removeText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
});