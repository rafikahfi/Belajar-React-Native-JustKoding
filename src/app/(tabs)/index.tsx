import { LinearGradient } from "expo-linear-gradient";
import { Image, StyleSheet, Text, View } from "react-native";
import Header from "../../../components/Header";
import { COLOR } from "../../../constants/color";

const HomeScreen = () => {
  return (
    <LinearGradient colors={[COLOR.background, COLOR.backgroundLight]} style={{ flex: 1 }}>
      <Header />
      <View style={styles.container}>
        <View style={styles.card}>
          <Image source={require("../../../assets/images/1.webp")} style={styles.imageFull} />
          <View style={styles.overlay}>
            <Text style={styles.title}>Pizza</Text>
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
    fontSize: 32,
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
