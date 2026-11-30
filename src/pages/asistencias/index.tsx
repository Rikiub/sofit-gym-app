import { useState } from "react";
import { View } from "react-native";

import { Toast } from "@/components/ui/Toast";

import { AsistenciaHeader } from "./components/AsistenciaHeader";
import { AsistenciaTabBar } from "./components/AsistenciaTabBar";
import { ControlTab } from "./components/ControlTab";
import { HistorialTab } from "./components/HistorialTab";
import { OcupacionTab } from "./components/OcupacionTab";
import { USE_MOCK_DATA } from "./data";
import { styles } from "./styles";
import type { AsistenciaTab } from "./types";
import { useAsistencias } from "./useAsistencias";

export function AsistenciasScreen() {
  const {
    asistencias,
    loading,
    toast,
    showToast,
    registrarEntrada,
    actualizarHora,
    eliminarEntrada,
  } = useAsistencias();
  const [activeTab, setActiveTab] = useState<AsistenciaTab>("control");

  return (
    <View style={styles.screen}>
      <AsistenciaHeader modoDemo={USE_MOCK_DATA} />

      <Toast {...toast} />

      <View style={{ flex: 1 }}>
        {activeTab === "control" && (
          <ControlTab
            asistencias={asistencias}
            loading={loading}
            registrarEntrada={registrarEntrada}
            actualizarHora={actualizarHora}
            eliminarEntrada={eliminarEntrada}
            showToast={showToast}
          />
        )}

        {activeTab === "historial" && <HistorialTab asistencias={asistencias} />}

        {activeTab === "ocupacion" && <OcupacionTab asistencias={asistencias} />}
      </View>

      <AsistenciaTabBar activeTab={activeTab} onChange={setActiveTab} />
    </View>
  );
}
