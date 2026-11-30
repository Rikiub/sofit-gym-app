import { useMemo, type ComponentProps } from "react";
import { ScrollView, Text, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { Card } from "@/components/ui/Card";
import { colors } from "@/theme/colors";
import { FRANJAS_HORARIAS } from "../data";
import { getTodayStr } from "../fecha";
import { calcularOcupacion } from "../logic";
import { styles } from "../styles";
import type { Asistencia } from "../types";

type IconName = ComponentProps<typeof FontAwesome5>["name"];

type OcupacionTabProps = {
  asistencias: Asistencia[];
};

export function OcupacionTab({ asistencias }: OcupacionTabProps) {
  const franjas = useMemo(() => calcularOcupacion(asistencias, FRANJAS_HORARIAS), [asistencias]);
  const maxTotal = Math.max(...franjas.map((f) => f.total), 1);

  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <Card icon="chart-bar" title={`Ocupación por Franjas (${getTodayStr()})`}>
        {franjas.map((franja) => {
          const pct = Math.round((franja.total / maxTotal) * 100);

          return (
            <View key={franja.nombre} style={styles.franjaBox}>
              <View style={styles.franjaTop}>
                <View style={styles.row}>
                  <FontAwesome5
                    name={franja.icon as IconName}
                    size={14}
                    color={colors.primary}
                    style={styles.franjaIcon}
                  />
                  <Text style={styles.franjaTitle}>{franja.nombre}</Text>
                </View>
                <Text style={styles.franjaCount}>{franja.total} entradas</Text>
              </View>
              <View style={styles.progressBg}>
                <View style={[styles.progressFill, { width: `${pct}%` }]} />
              </View>
            </View>
          );
        })}
      </Card>
    </ScrollView>
  );
}
