import { Link } from "expo-router";
import { Text, View } from "react-native";
import Header from "../../../components/Header";

const RecipeScreen = () => {
  return (
    <View>
      <Header />
      <Text>Ini halaman Recipe</Text>
      <Link style={{ fontSize: 20, color: "blue" }} href={"/"}>
        Kembali ke Home
      </Link>
    </View>
  );
};

export default RecipeScreen;
