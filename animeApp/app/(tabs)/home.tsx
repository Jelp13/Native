import { useEffect, useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch("https://api.jikan.moe/v4/anime?limit=20")
      .then((res) => res.json())
      .then((data) => {
        setAnimes(data.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loadingText}>Cargando animes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={animes}
        keyExtractor={(item) => item.mal_id.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push({
              pathname: "/details",
              params: {
                title: item.title,
                image: item.images.jpg.image_url,
                synopsis: item.synopsis || "Sin descripción disponible",
              }
            })}
          >
            <Image source={{ uri: item.images.jpg.image_url }} style={styles.image} />
            <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 10,
    backgroundColor: "#000"
  },
  loadingContainer: {
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center",
    backgroundColor: "#000"
  },
  loadingText: {
    color: "#fff",
    marginTop: 10
  },
  card: {
    flex: 1,
    margin: 5,
    backgroundColor: "#222",
    borderRadius: 10,
    padding: 8
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 10
  },
  title: {
    color: "#fff",
    fontSize: 14,
    marginTop: 5
  }
});