import { Text, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { colors } from "@/theme/colors";

import { styles } from "../styles";

type AsistenciaHeaderProps = {
  modoDemo: boolean;
};

export function AsistenciaHeader({ modoDemo }: AsistenciaHeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.row}>
        <FontAwesome5 name="door-open" size={20} color={colors.white} />
        <Text style={styles.headerTitle}>SOFIT GYM • Asistencia</Text>
      </View>
      <View style={styles.badgeMode}>
        <Text style={styles.badgeModeText}>{modoDemo ? "MODO DEMO" : "EN LÍNEA"}</Text>
      </View>
    </View>
  );
}
