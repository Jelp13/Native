import { useState } from "react";
import { View, TextInput, StyleSheet, FlatList, Text, Image, TouchableOpacity, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const searchAnime = async () => {
    if (!query.trim()) return;

    try {
      setLoading(true);
      const res = await fetch(`https://api.jikan.moe/v4/anime?q=${query}`);
      const data = await res.json();
      setResults(data.data || []);
    } catch (error) {
      console.error("Error buscando anime:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Buscar anime..."
        placeholderTextColor="#999"
        style={styles.input}
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={searchAnime}
      />

      {loading && <ActivityIndicator size="large" color="#fff" style={{ marginTop: 20 }} />}

      <FlatList
        data={results}
        keyExtractor={(item) => item.mal_id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/details",
                params: {
                  title: item.title,
                  image: item.images.jpg.image_url,
                  synopsis: item.synopsis || "Sin descripción disponible",
                },
              })
            }
          >
            <Image source={{ uri: item.images.jpg.image_url }} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.desc} numberOfLines={3}>
                {item.synopsis || "Sin descripción"}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          !loading && query.trim() !== "" && (
            <Text style={styles.empty}>No se encontraron resultados</Text>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 15,
  },
  input: {
    backgroundColor: "#1e1e1e",
    padding: 12,
    borderRadius: 10,
    color: "white",
    marginBottom: 10,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#1b1b1b",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    gap: 10,
  },
  image: {
    width: 70,
    height: 100,
    borderRadius: 8,
  },
  title: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  desc: {
    color: "#ccc",
    marginTop: 5,
    fontSize: 13,
  },
  empty: {
    color: "#666",
    textAlign: "center",
    marginTop: 50,
  },
});