import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

import type { Asistencia, ResumenAsistencias } from "@/types/asistencia";
import { splitFecha } from "@/utils/fecha";

import { SectionCard } from "./SectionCard";
import { colors, styles } from "./styles";

type HistorialTabProps = {
  resumen: ResumenAsistencias;
  historial: Asistencia[];
  termino: string;
  inicio: string;
  fin: string;
  onChangeTermino: (termino: string) => void;
  onChangeInicio: (inicio: string) => void;
  onChangeFin: (fin: string) => void;
  onLimpiarFiltros: () => void;
};

export function HistorialTab({
  resumen,
  historial,
  termino,
  inicio,
  fin,
  onChangeTermino,
  onChangeInicio,
  onChangeFin,
  onLimpiarFiltros,
}: HistorialTabProps) {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>HOY</Text>
          <Text style={styles.statValue}>{resumen.hoy}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>MES</Text>
          <Text style={styles.statValue}>{resumen.mes}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>TOTAL</Text>
          <Text style={styles.statValue}>{resumen.total}</Text>
        </View>
      </View>

      <View style={[styles.statBox, styles.lastVisitBox]}>
        <Text style={styles.statLabel}>ÚLTIMA VISITA REGISTRADA</Text>
        <Text style={[styles.statValue, styles.statValueSmall]}>{resumen.ultima}</Text>
      </View>

      <SectionCard icon="filter" title="Filtros de Historial" iconColor={colors.info}>
        <Text style={styles.label}>CLIENTE (NOMBRE O CÉDULA)</Text>
        <TextInput
          style={[styles.input, styles.inputMargin]}
          placeholder="Ej: Carlos o 28456123"
          value={termino}
          onChangeText={onChangeTermino}
        />
        <View style={styles.rowInputs}>
          <View style={styles.rowInputItem}>
            <Text style={styles.label}>DESDE (YYYY-MM-DD)</Text>
            <TextInput
              style={styles.input}
              placeholder="2026-11-01"
              value={inicio}
              onChangeText={onChangeInicio}
            />
          </View>
          <View style={styles.rowInputItem}>
            <Text style={styles.label}>HASTA (YYYY-MM-DD)</Text>
            <TextInput
              style={styles.input}
              placeholder="2026-11-30"
              value={fin}
              onChangeText={onChangeFin}
            />
          </View>
        </View>
        <TouchableOpacity style={styles.btnSecondary} onPress={onLimpiarFiltros}>
          <Text style={styles.btnSecondaryText}>Ver Todo (Limpiar Filtros)</Text>
        </TouchableOpacity>
      </SectionCard>

      <SectionCard icon="history" title={`Registros (${historial.length})`} iconColor={colors.info}>
        {historial.map((item, index) => {
          const { dia, hora } = splitFecha(item.fecha);

          return (
            <View key={item.id_asistencia} style={styles.entryRow}>
              <Text style={styles.indexBadge}>{index + 1}</Text>
              <View style={styles.historyInfo}>
                <Text style={styles.entryName}>{item.nombre_cliente}</Text>
                <Text style={styles.entrySub}>CI: {item.cedula_cliente}</Text>
              </View>
              <View style={styles.historyRight}>
                <Text style={styles.entryTime}>{hora}</Text>
                <Text style={styles.entrySub}>{dia}</Text>
              </View>
            </View>
          );
        })}
      </SectionCard>
    </ScrollView>
  );
}
