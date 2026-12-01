import { Produto } from "@/types/Produtos";

export type RootStackParamList = {
  Home: undefined;
  Details: {
    produto: Produto;
  };
};