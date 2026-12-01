import { Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { Button } from "@/components/Button";
import { RootStackParamList } from "@/routes/navigationTypes";

import { styles } from "./styles";

type Props = NativeStackScreenProps<RootStackParamList, "Details">;

export function Details({ navigation, route }: Props) {
  const { produto } = route.params;

  const semEstoque = produto.quantidade === 0;

  function handleGoBack() {
    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.label}>Produto</Text>
        <Text style={styles.value}>{produto.nome}</Text>

        <Text style={styles.label}>Descrição</Text>
        <Text style={styles.value}>
          {produto.descricao ? produto.descricao : "Sem descrição"}
        </Text>

        <Text style={styles.label}>Categoria</Text>
        <Text style={styles.value}>{produto.categoria}</Text>

        <Text style={styles.label}>Quantidade em estoque</Text>
        <Text style={styles.value}>
          {semEstoque ? "Sem estoque" : produto.quantidade}
        </Text>

        <Text style={styles.label}>Código</Text>
        <Text style={styles.value}>{produto.id}</Text>

        <Text style={styles.label}>Preço</Text>
        <Text style={styles.price}>
          R$ {produto.preco.toFixed(2).replace(".", ",")}
        </Text>
      </View>

      <Button title="Voltar ao catálogo" onPress={handleGoBack} />
    </View>
  );
}