import { Button, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "@/routes/navigationTypes";

import { styles } from "./styles";

// add props
type Props = NativeStackScreenProps<
  RootStackParamList,
  "Home"
>;

// add parâmetros
export function Home({ navigation }: Props) {
	// add função
  function handleOpenDetails() {
    navigation.navigate("Details", {
      productId: "1",
      name: "Notebook",
      description:
        "Notebook com 16 GB de memória RAM e armazenamento SSD.",
      price: 3500,
    });
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>
          Notebook
        </Text>

        <Text style={styles.description}>
          Notebook com 16 GB de memória RAM e armazenamento SSD.
        </Text>

        <Text style={styles.price}>
          R$ 3.500,00
        </Text>

        <Button
          title="Ver detalhes"
          onPress={handleOpenDetails}
        />
      </View>
    </View>
  );
}