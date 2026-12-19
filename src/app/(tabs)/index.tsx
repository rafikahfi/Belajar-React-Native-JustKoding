import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import Header from "../../../components/Header";
import { COLOR } from "../../../constants/color";

const HomeScreen = () => {
  // Random Number
  const setRandomNum = Math.floor(Math.random() * 30) + 1;

  const [recipes, setRecipes] = useState<Record<string, any>>({});
  const getRecipes = async () => {
    const recipe = await axios.get(`https://dummyjson.com/recipes/${setRandomNum}`);
    setRecipes(recipe.data);
  };

  useEffect(() => {
    getRecipes();
  }, []);

  return (
    <LinearGradient colors={[COLOR.background, COLOR.backgroundLight]} style={{ flex: 1 }}>
      <Header />
      <View style={styles.container}>
        <View style={styles.card}>
          <Image source={{ uri: recipes.image }} style={styles.imageFull} />
          <View style={styles.overlay}>
            <Text style={styles.title}>{recipes.name}</Text>
            <Text
              style={{
                color: COLOR.white,
                textShadowColor: COLOR.primary,
                textShadowOffset: { width: 1, height: 1 },
                textShadowRadius: 3,
              }}
            >
              {recipes.cookTimeMinutes} Minutes
            </Text>
          </View>
        </View>
        <Text style={styles.randomText}>Random Recipe</Text>
      </View>
    </LinearGradient>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageFull: {
    width: "100%",
    height: 400,
    borderRadius: 25,
    elevation: 15,
  },
  card: {
    position: "relative",
    marginBottom: 20,
    borderRadius: 12,
  },
  overlay: {
    position: "absolute",
    bottom: 5,
    left: 16,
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
  randomText: {
    fontSize: 20,
    letterSpacing: 5,
    color: COLOR.primary,
    paddingHorizontal: 15,
  },
});
