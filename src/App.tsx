import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Navigation } from "@/pages/_navigation";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Navigation />
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
