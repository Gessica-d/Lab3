import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { Home } from "@/pages/Home";
import { Details } from "@/pages/Details";

import { RootStackParamList } from "./navigationTypes";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppRoutes() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerTitleAlign: "center",
        headerTintColor: "#FFFFFF",
        headerStyle: {
          backgroundColor: "#2C46B1",
        },
        contentStyle: {
          backgroundColor: "#F2F4F8",
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={Home}
        options={{
          title: "Catálogo de produtos",
        }}
      />

      <Stack.Screen
        name="Details"
        component={Details}
        options={({ route }) => ({
          title: route.params.produto.nome,
        })}
      />
    </Stack.Navigator>
  );
}