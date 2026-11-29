import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Layout } from "@/pages/_layout";
import { HomeScreen } from "@/pages/home";
import { ProfileScreen } from "./profile";

const RootStack = createNativeStackNavigator({
  layout: Layout,
  initialRouteName: "Inicio",
  screens: {
    Inicio: HomeScreen,
    Perfil: ProfileScreen,
  },
});
export const Navigation = createStaticNavigation(RootStack);
