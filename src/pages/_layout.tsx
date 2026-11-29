import { ReactNode } from "react";
import { View } from "react-native";

export function Layout({ children }: { children?: ReactNode }) {
  return <View>{children}</View>;
}
