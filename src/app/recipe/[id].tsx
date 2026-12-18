import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";
import Header from "../../../components/Header";

const DetailRecipe = () => {
  const { id } = useLocalSearchParams();
  return (
    <View>
      <Header btnBack={true} />
      <Text style={{ fontSize: 30 }}>Detail recipe id: {id}</Text>
    </View>
  );
};

export default DetailRecipe;
