import type { ReactNode } from "react";
import {
  Modal as RNModal,
  ModalProps,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { colors } from "@/theme/colors";

type AppModalProps = {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  animationType?: ModalProps["animationType"];
  /** Ajusta la altura al contenido en lugar de ocupar el 75% de la pantalla. */
  autoHeight?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  bodyStyle?: StyleProp<ViewStyle>;
};

/** Modal con overlay, encabezado y botón de cierre. */
export function AppModal({
  visible,
  title,
  onClose,
  children,
  animationType = "fade",
  autoHeight = false,
  containerStyle,
  bodyStyle,
}: AppModalProps) {
  return (
    <RNModal visible={visible} animationType={animationType} transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={[styles.container, autoHeight && styles.containerAuto, containerStyle]}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <TouchableOpacity onPress={onClose} hitSlop={8} accessibilityLabel="Cerrar">
              <FontAwesome5 name="times" size={18} color={colors.white} />
            </TouchableOpacity>
          </View>
          <View style={[styles.body, bodyStyle]}>{children}</View>
        </View>
      </View>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: "center",
    padding: 16,
  },
  container: {
    backgroundColor: colors.white,
    borderRadius: 20,
    height: "75%",
    overflow: "hidden",
  },
  containerAuto: {
    height: "auto",
  },
  header: {
    backgroundColor: colors.primary,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    flex: 1,
    marginRight: 8,
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
  body: {
    padding: 16,
  },
});
