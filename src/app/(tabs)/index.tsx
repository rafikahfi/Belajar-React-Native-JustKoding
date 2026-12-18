import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import Header from "../../../components/Header";
import { COLOR } from "../../../constants/color";

const HomeScreen = () => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
    },
  });

  return (
    <LinearGradient colors={[COLOR.background, COLOR.backgroundLight]} style={{ flex: 1 }}>
      <Header />
      <View style={styles.container}>
        <Text>Hello, World!</Text>

        <Link style={{ fontSize: 20, color: "blue" }} href={"/recipe"}>
          Ke Recipe
        </Link>
        <Text style={{ fontSize: 30, fontWeight: "bold" }}>List Recipe</Text>
        <Link style={{ fontSize: 20, color: "blue" }} href={"/recipe/1"}>
          Recipe 1
        </Link>
        <Link style={{ fontSize: 20, color: "blue" }} href={"/recipe/22"}>
          Recipe 22
        </Link>
        <Link style={{ fontSize: 20, color: "blue" }} href={"/recipe/155"}>
          Recipe 155
        </Link>
      </View>
    </LinearGradient>
  );
};

export default HomeScreen;
