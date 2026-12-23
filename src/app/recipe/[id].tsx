import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import Header from "../../../components/Header";
import { COLOR } from "../../../constants/color";

const DetailRecipe = () => {
  const { id } = useLocalSearchParams();
  const [recipe, setRecipe] = useState<Record<string, any>>({});
  const getRecipe = async () => {
    const { data } = await axios.get(`https://dummyjson.com/recipe/${id}`);
    setRecipe(data);
  };

  useEffect(() => {
    getRecipe();
  }, []);
  return (
    <LinearGradient colors={[COLOR.background, COLOR.backgroundLight]} style={{ flex: 1 }}>
      <Header />
      <ScrollView>
        {/* Image */}
        <View style={styles.container}>
          <View style={styles.card}>
            <Image source={{ uri: recipe.image }} style={styles.imageFull} />
            <View style={styles.overlay}>
              <Text style={styles.title}>{recipe.name}</Text>
            </View>
          </View>
        </View>
        {/* Content */}
        <View>
          {/* Stats */}
          <View>
            <View>
              <Ionicons name="time" size={20} color={COLOR.Active} />
              <Text>{recipe.cookTimeMinutes}</Text>
              <Text>Cooking Time (Minutes)</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

export default DetailRecipe;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageFull: {
    width: "100%",
    height: 320,
    borderRadius: 25,
    elevation: 15,
  },
  card: {
    position: "relative",
    marginHorizontal: 16,
    marginBottom: 20,
    borderRadius: 12,
  },
  overlay: {
    position: "absolute",
    bottom: 5,
    left: 16,
    right: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: COLOR.white,
    marginBottom: 8,
    textShadowColor: COLOR.primary,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});
