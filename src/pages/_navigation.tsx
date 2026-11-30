import { createStaticNavigation } from "@react-navigation/native";
import { Layout } from "@/pages/_layout";
import { HomeScreen } from "@/pages/home";
import { AsistenciasScreen } from "@/pages/asistencias";
import { ProfileScreen } from "@/pages/perfil";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { AppTabBar } from "@/components/navigation/AppTabBar";

const RootStack = createBottomTabNavigator({
  layout: Layout,
  initialRouteName: "Inicio",
  tabBar: (props) => <AppTabBar {...props} />,
  screenOptions: {
    tabBarHideOnKeyboard: true,
  },
  screens: {
    Inicio: HomeScreen,
    Asistencias: AsistenciasScreen,
    Perfil: ProfileScreen,
  },
});
export const Navigation = createStaticNavigation(RootStack);
