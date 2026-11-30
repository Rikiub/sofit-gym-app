import { ScrollView, Text, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { StatCard } from "@/components/ui/StatCard";
import { colors } from "@/theme/colors";
import type { Asistencia, ResumenAsistencias } from "@/types/asistencia";
import { splitFecha } from "@/utils/fecha";

import { styles } from "./styles";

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
        <StatCard label="HOY" value={resumen.hoy} />
        <StatCard label="MES" value={resumen.mes} />
        <StatCard label="TOTAL" value={resumen.total} />
      </View>

      <StatCard
        label="ÚLTIMA VISITA REGISTRADA"
        value={resumen.ultima}
        style={styles.lastVisitBox}
        valueStyle={styles.statValueSmall}
      />

      <Card icon="filter" title="Filtros de Historial" iconColor={colors.info}>
        <Input
          label="CLIENTE (NOMBRE O CÉDULA)"
          placeholder="Ej: Carlos o 28456123"
          value={termino}
          onChangeText={onChangeTermino}
          containerStyle={styles.spacedInput}
        />
        <View style={styles.rowInputs}>
          <Input
            label="DESDE (YYYY-MM-DD)"
            placeholder="2026-11-01"
            value={inicio}
            onChangeText={onChangeInicio}
            containerStyle={styles.rowInputItem}
          />
          <Input
            label="HASTA (YYYY-MM-DD)"
            placeholder="2026-11-30"
            value={fin}
            onChangeText={onChangeFin}
            containerStyle={styles.rowInputItem}
          />
        </View>
        <Button
          label="Ver Todo (Limpiar Filtros)"
          variant="secondary"
          onPress={onLimpiarFiltros}
          style={styles.spacedButton}
        />
      </Card>

      <Card icon="history" title={`Registros (${historial.length})`} iconColor={colors.info}>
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
      </Card>
    </ScrollView>
  );
}
