import { createStaticNavigation } from "@react-navigation/native";
import { Layout } from "@/pages/_layout";
import { HomeScreen } from "@/pages/home";
import { ProfileScreen } from "./profile";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const RootStack = createBottomTabNavigator({
  layout: Layout,
  initialRouteName: "Inicio",
  screens: {
    Inicio: HomeScreen,
    Perfil: ProfileScreen,
  },
});
export const Navigation = createStaticNavigation(RootStack);
