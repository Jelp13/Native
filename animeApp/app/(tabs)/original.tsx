import React, { useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, Image, ScrollView, StyleSheet } from "react-native";

export default function Original() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [anime, setAnime] = useState<any>(null);

  // IDs reales de la API Jikan
  const moodToGenre: Record<string, number> = {
    happy: 4,        // Comedy
    sad: 8,          // Drama
    motivated: 1,    // Action
    boring: 2,       // Adventure
    stressed: 36,    // Slice of Life
  };

  const moods = [
    { key: "happy", label: "Feliz" },
    { key: "sad", label: "Triste" },
    { key: "motivated", label: "Motivado" },
    { key: "boring", label: "Aburrido" },
    { key: "stressed", label: "Estresado" },
  ];

  const fetchAnime = async (mood: string) => {
    setLoading(true);
    setAnime(null);
    setSelectedMood(mood);

    try {
      const genreId = moodToGenre[mood];

      const response = await fetch(
        `https://api.jikan.moe/v4/anime?genres=${genreId}&limit=25`
      );

      const json = await response.json();

      if (json.data && json.data.length > 0) {
        const randomAnime = json.data[Math.floor(Math.random() * json.data.length)];
        setAnime(randomAnime);
      } else {
        setAnime("empty");
      }
    } catch (error) {
      console.log(error);
      setAnime("error");
    }

    setLoading(false);
  };

  return (
    <ScrollView style={styles.container}>
      
      <Text style={styles.title}>Recomendación por Estado de Ánimo</Text>

      <Text style={styles.subtitle}>
        Selecciona tu estado de ánimo y te recomendaré un anime adecuado.
      </Text>

      {/* BOTONES DE ESTADOS DE ÁNIMO */}
      <View style={styles.moodContainer}>
        {moods.map((m) => (
          <TouchableOpacity
            key={m.key}
            style={[
              styles.moodButton,
              selectedMood === m.key && styles.moodButtonSelected,
            ]}
            onPress={() => fetchAnime(m.key)}
          >
            <Text style={styles.moodText}>{m.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* CARGANDO */}
      {loading && <ActivityIndicator size="large" style={{ marginTop: 20 }} />}

      {/* SIN RESULTADOS */}
      {anime === "empty" && (
        <Text style={styles.noAnime}>No hay animes para este estado de ánimo.</Text>
      )}

      {/* ERROR */}
      {anime === "error" && (
        <Text style={styles.noAnime}>Ocurrió un error. Intenta nuevamente.</Text>
      )}

      {/* RESULTADO */}
      {anime && anime !== "empty" && anime !== "error" && (
        <View style={styles.animeBox}>
          <Image
            source={{ uri: anime.images.jpg.large_image_url }}
            style={styles.animeImage}
          />

          <Text style={styles.animeTitle}>{anime.title}</Text>

          <Text style={styles.animeInfo}>
            ⭐ {anime.score || "N/A"}   |   📺 {anime.episodes || "?"} episodios
          </Text>

          <Text style={styles.synopsis}>
            {anime.synopsis || "Sin descripción disponible."}
          </Text>
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#000",
  },
  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    color: "#ccc",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
  },
  moodContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },
  moodButton: {
    backgroundColor: "#222",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  moodButtonSelected: {
    backgroundColor: "#5A00FF",
  },
  moodText: {
    color: "#fff",
  },
  animeBox: {
    marginTop: 25,
    padding: 16,
    backgroundColor: "#111",
    borderRadius: 12,
  },
  animeImage: {
    width: "100%",
    height: 420,
    borderRadius: 12,
    marginBottom: 10,
  },
  animeTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 6,
    textAlign: "center",
  },
  animeInfo: {
    color: "#aaa",
    textAlign: "center",
    marginBottom: 10,
  },
  synopsis: {
    color: "#ccc",
    fontSize: 14,
    textAlign: "justify",
  },
  noAnime: {
    color: "#ccc",
    textAlign: "center",
    marginTop: 20,
  },
});
