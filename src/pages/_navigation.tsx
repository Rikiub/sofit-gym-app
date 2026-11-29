import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeScreen } from "@/pages/home";
import { Layout } from "@/pages/_layout";

const RootStack = createNativeStackNavigator({
  layout: Layout,
  screens: {
    Home: HomeScreen,
  },
});
export const Navigation = createStaticNavigation(RootStack);
