import { createStaticNavigation } from "@react-navigation/native";
import { Layout } from "@/pages/_layout";
import { HomeScreen } from "@/pages/home";
import { AsistenciasScreen } from "@/pages/asistencias";
import { ProfileScreen } from "@/pages/perfil";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontAwesome5 } from "@expo/vector-icons";
import { AppTabBar } from "@/components/navigation/AppTabBar";

const RootStack = createBottomTabNavigator({
  layout: Layout,
  initialRouteName: "Inicio",
  tabBar: (props) => <AppTabBar {...props} />,
  screenOptions: {
    tabBarHideOnKeyboard: true,
  },
  screens: {
    Inicio: {
      screen: HomeScreen,
      options: {
        tabBarIcon: ({ color, size }) => (
          <FontAwesome5 name="home" size={size} color={color} />
        ),
      },
    },
    Asistencias: {
      screen: AsistenciasScreen,
      options: {
        tabBarIcon: ({ color, size }) => (
          <FontAwesome5 name="clipboard-list" size={size} color={color} />
        ),
      },
    },
    Perfil: {
      screen: ProfileScreen,
      options: {
        tabBarIcon: ({ color, size }) => (
          <FontAwesome5 name="user" size={size} color={color} />
        ),
      },
    },
  },
});
export const Navigation = createStaticNavigation(RootStack);
