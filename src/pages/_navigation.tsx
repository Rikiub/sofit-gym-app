import { createStaticNavigation } from "@react-navigation/native";
import { Layout } from "@/pages/_layout";
import { HomeScreen } from "@/pages/home";
import { AsistenciasScreen } from "@/pages/asistencias";
import { ProfileScreen } from "@/pages/profile";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const RootStack = createBottomTabNavigator({
  layout: Layout,
  initialRouteName: "Inicio",
  screens: {
    Inicio: HomeScreen,
    Perfil: ProfileScreen,
    Asistencias: AsistenciasScreen,
  },
});
export const Navigation = createStaticNavigation(RootStack);
