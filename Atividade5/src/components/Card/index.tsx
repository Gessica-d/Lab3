import { View, Text, TouchableOpacity, TouchableOpacityProps } from "react-native";

import { Produto } from "@/types/Produtos";

import { styles } from "./styles";

type Props = TouchableOpacityProps & {
  data: Produto;
  onRemove: () => void;
};

export function Card({ data, onRemove, ...rest }: Props) {
  const semEstoque = data.quantidade === 0;

  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.8} {...rest}>
      <View style={styles.info}>
        <Text style={styles.nome}>{data.nome}</Text>
        <Text style={styles.categoria}>{data.categoria}</Text>

        {data.descricao ? (
          <Text style={styles.descricao}>{data.descricao}</Text>
        ) : null}
      </View>

      <View style={styles.detalhes}>
        <View>
          <Text style={styles.preco}>
            R$ {data.preco.toFixed(2).replace(".", ",")}
          </Text>
          <Text
            style={[
              styles.quantidade,
              { color: semEstoque ? "#D32F2F" : "#526078" },
            ]}
          >
            {semEstoque ? "Sem estoque" : `Qtd: ${data.quantidade}`}
          </Text>
        </View>

        <TouchableOpacity style={styles.remover} onPress={onRemove}>
          <Text style={styles.removerTexto}>Remover</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}