import { recipeData } from "@/app/(tabs)";
import { useRouter } from "expo-router";
import { FC } from "react";
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLOR } from "../constants/color";

const RecipeItem: FC<recipeData> = ({ id, name, cookTimeMinutes, image }) => {
  const router = useRouter();
  return (
    <TouchableOpacity style={styles.container} onPress={() => router.push(`/recipe/${id}`)}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: image }} style={styles.image} />
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.time}>{cookTimeMinutes} Minutes</Text>
      </View>
    </TouchableOpacity>
  );
};

export default RecipeItem;

const { width } = Dimensions.get("window");
const cardWidth = (width - 48) / 2;

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    backgroundColor: COLOR.Active,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 4,
  },

  imageContainer: {
    height: 140,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  content: {
    padding: 12,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
    color: COLOR.white,
    marginBottom: 6,
    lineHeight: 20,
  },

  time: {
    color: COLOR.white,
  },
});
