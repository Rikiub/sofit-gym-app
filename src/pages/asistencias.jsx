import React, { useState, useEffect, useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
  ScrollView,
  StatusBar,
  Platform,
  ActivityIndicator,
} from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

// ============================================================================
// CONFIGURACIÓN DE API (Conecta con tu Controlador PHP)
// ============================================================================
const USE_MOCK_DATA = true; // Cambia a false cuando conectes tu servidor PHP
const API_BASE_URL = "http://192.168.1.100/sofit_gym/asistencia"; // Tu URL local o dominio

const MINUTOS_ANTI_DUPLICADO = 30;

// Datos iniciales de prueba (simulan tablas: persona, cliente, membresia, asistencia_gimnasio)
const CLIENTES_MOCK = [
  {
    cedula_cliente: "28456123",
    nombre: "Carlos Mendoza",
    correo: "carlos@mail.com",
    telefono: "0414-1234567",
    fecha_fin: "2026-12-30",
  },
  {
    cedula_cliente: "30112987",
    nombre: "María Fernanda Pérez",
    correo: "mafer@mail.com",
    telefono: "0424-9876543",
    fecha_fin: "2026-12-15",
  },
  {
    cedula_cliente: "26987456",
    nombre: "José Gregorio Silva",
    correo: "joseg@mail.com",
    telefono: "0412-5554433",
    fecha_fin: "2027-01-10",
  },
  {
    cedula_cliente: "31200450",
    nombre: "Ana Sofía Rojas",
    correo: "anasofia@mail.com",
    telefono: "0416-3332211",
    fecha_fin: "2026-12-20",
  },
  {
    cedula_cliente: "25443210",
    nombre: "Luis Alejandro Gómez",
    correo: "luisg@mail.com",
    telefono: "0414-7778899",
    fecha_fin: "2026-12-05",
  },
];

const getTodayStr = () => new Date().toISOString().split("T")[0];
const getNowTimeStr = () => {
  const now = new Date();
  return now.toTimeString().split(" ")[0]; // HH:MM:SS
};

const ASISTENCIAS_INICIALES_MOCK = [
  {
    id_asistencia: 101,
    cedula_cliente: "28456123",
    nombre_cliente: "Carlos Mendoza",
    fecha: `${getTodayStr()} 07:15:20`,
  },
  {
    id_asistencia: 102,
    cedula_cliente: "30112987",
    nombre_cliente: "María Fernanda Pérez",
    fecha: `${getTodayStr()} 08:40:05`,
  },
  {
    id_asistencia: 103,
    cedula_cliente: "26987456",
    nombre_cliente: "José Gregorio Silva",
    fecha: `${getTodayStr()} 16:10:00`,
  },
  {
    id_asistencia: 98,
    cedula_cliente: "31200450",
    nombre_cliente: "Ana Sofía Rojas",
    fecha: "2026-11-28 18:05:12",
  },
  {
    id_asistencia: 97,
    cedula_cliente: "28456123",
    nombre_cliente: "Carlos Mendoza",
    fecha: "2026-11-27 07:30:00",
  },
];

export function AsistenciasScreen() {
  // Navegación por pestañas: 'control' | 'historial' | 'ocupacion'
  const [activeTab, setActiveTab] = useState("control");
  const [loading, setLoading] = useState(false);

  // Notificación Toast
  const [toast, setToast] = useState({
    visible: false,
    message: "",
    type: "success",
  });

  // Estado principal de asistencias
  const [asistencias, setAsistencias] = useState(ASISTENCIAS_INICIALES_MOCK);

  // Formulario de registro
  const [selectedCliente, setSelectedCliente] = useState(null);
  const [horaRegistro, setHoraRegistro] = useState(getNowTimeStr());

  // Búsqueda en tabla "Entradas de hoy"
  const [searchHoy, setSearchHoy] = useState("");

  // Modales
  const [modalClientesVisible, setModalClientesVisible] = useState(false);
  const [searchClienteModal, setSearchClienteModal] = useState("");

  const [modalEditarVisible, setModalEditarVisible] = useState(false);
  const [editItem, setEditItem] = useState({
    id: null,
    cedula: "",
    nombre: "",
    hora: "",
  });

  const [modalEliminarVisible, setModalEliminarVisible] = useState(false);
  const [deleteItem, setDeleteItem] = useState(null);

  // Filtros de Historial
  const [histTermino, setHistTermino] = useState("");
  const [histInicio, setHistInicio] = useState("");
  const [histFin, setHistFin] = useState("");

  // Reloj automático en campo Hora si no ha sido editado manualmente
  useEffect(() => {
    const interval = setInterval(() => {
      setHoraRegistro(getNowTimeStr());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (message, type = "success") => {
    setToast({ visible: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3500);
  };

  // ==========================================================================
  // LÓGICA DE NEGOCIO (Replica AsistenciaModel.php)
  // ==========================================================================

  // 1. Entradas de hoy filtradas
  const entradasHoy = useMemo(() => {
    const hoy = getTodayStr();
    const list = asistencias
      .filter((a) => a.fecha.startsWith(hoy))
      .sort((a, b) => b.fecha.localeCompare(a.fecha));

    if (!searchHoy.trim()) return list;
    const q = searchHoy.toLowerCase();
    return list.filter(
      (item) =>
        item.cedula_cliente.toLowerCase().includes(q) ||
        item.nombre_cliente.toLowerCase().includes(q) ||
        item.fecha.split(" ")[1].includes(q),
    );
  }, [asistencias, searchHoy]);

  // 2. Clientes activos filtrados en el modal
  const clientesFiltrados = useMemo(() => {
    if (!searchClienteModal.trim()) return CLIENTES_MOCK;
    const q = searchClienteModal.toLowerCase();
    return CLIENTES_MOCK.filter(
      (c) =>
        c.cedula_cliente.includes(q) ||
        c.nombre.toLowerCase().includes(q) ||
        c.correo.toLowerCase().includes(q) ||
        c.telefono.includes(q),
    );
  }, [searchClienteModal]);

  // 3. Registrar nueva entrada (incluye validación anti-duplicado de 30 min)
  const handleRegistrarEntrada = async () => {
    if (!selectedCliente) {
      showToast("Debe seleccionar un cliente.", "error");
      return;
    }

    const hoy = getTodayStr();
    const horaFinal = horaRegistro.trim() || getNowTimeStr();
    const fechaCompleta = `${hoy} ${horaFinal}`;

    if (USE_MOCK_DATA) {
      // Verificar entrada reciente (< 30 minutos)
      const ahoraMs = new Date(fechaCompleta.replace(" ", "T")).getTime();
      const reciente = asistencias.find((a) => {
        if (a.cedula_cliente !== selectedCliente.cedula_cliente) return false;
        const regMs = new Date(a.fecha.replace(" ", "T")).getTime();
        const diffMin = Math.abs(ahoraMs - regMs) / 60000;
        return diffMin <= MINUTOS_ANTI_DUPLICADO;
      });

      if (reciente) {
        const horaPrev = reciente.fecha.split(" ")[1];
        showToast(
          `${selectedCliente.nombre} ya tiene una entrada a las ${horaPrev} (últimos ${MINUTOS_ANTI_DUPLICADO} min).`,
          "error",
        );
        return;
      }

      const nueva = {
        id_asistencia: Date.now(),
        cedula_cliente: selectedCliente.cedula_cliente,
        nombre_cliente: selectedCliente.nombre,
        fecha: fechaCompleta,
      };

      setAsistencias((prev) => [nueva, ...prev]);
      setSelectedCliente(null);
      showToast(`Entrada registrada para ${nueva.nombre_cliente}`, "success");
    } else {
      // Conexión real a PHP (?action=registrar)
      try {
        setLoading(true);
        const formData = new FormData();
        formData.append("cedula", selectedCliente.cedula_cliente);
        formData.append("hora", horaFinal);

        const res = await fetch(`${API_BASE_URL}?action=registrar`, {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (data.success) {
          showToast(`Entrada registrada para ${data.nombre}`, "success");
          setSelectedCliente(null);
        } else {
          showToast(data.message || "No se pudo registrar", "error");
        }
      } catch (e) {
        showToast("Error de conexión con el servidor PHP", "error");
      } finally {
        setLoading(false);
      }
    }
  };

  // 4. Editar hora de entrada
  const abrirModalEditar = (item) => {
    setEditItem({
      id: item.id_asistencia,
      cedula: item.cedula_cliente,
      nombre: item.nombre_cliente,
      hora: item.fecha.split(" ")[1],
    });
    setModalEditarVisible(true);
  };

  const handleGuardarEdicion = () => {
    if (!editItem.hora.trim()) {
      showToast("Ingrese una hora válida (HH:MM:SS)", "error");
      return;
    }

    setAsistencias((prev) =>
      prev.map((item) => {
        if (item.id_asistencia === editItem.id) {
          const fechaParte = item.fecha.split(" ")[0];
          return { ...item, fecha: `${fechaParte} ${editItem.hora.trim()}` };
        }
        return item;
      }),
    );

    setModalEditarVisible(false);
    showToast("Hora de entrada actualizada", "success");
  };

  // 5. Eliminar entrada
  const abrirModalEliminar = (item) => {
    setDeleteItem(item);
    setModalEliminarVisible(true);
  };

  const handleConfirmarEliminar = () => {
    if (!deleteItem) return;
    setAsistencias((prev) =>
      prev.filter((item) => item.id_asistencia !== deleteItem.id_asistencia),
    );
    setModalEliminarVisible(false);
    setDeleteItem(null);
    showToast("Entrada eliminada correctamente", "success");
  };

  // 6. Cálculos de Resumen e Historial
  const historialFiltrado = useMemo(() => {
    return asistencias
      .filter((a) => {
        const fechaSolo = a.fecha.split(" ")[0];
        if (histTermino.trim()) {
          const q = histTermino.toLowerCase();
          const match =
            a.cedula_cliente.toLowerCase().includes(q) ||
            a.nombre_cliente.toLowerCase().includes(q);
          if (!match) return false;
        }
        if (histInicio && fechaSolo < histInicio) return false;
        if (histFin && fechaSolo > histFin) return false;
        return true;
      })
      .sort((a, b) => b.fecha.localeCompare(a.fecha));
  }, [asistencias, histTermino, histInicio, histFin]);

  const resumenStats = useMemo(() => {
    const hoy = getTodayStr();
    const mesActual = hoy.slice(0, 7); // YYYY-MM
    const hoyCount = historialFiltrado.filter((a) =>
      a.fecha.startsWith(hoy),
    ).length;
    const mesCount = historialFiltrado.filter((a) =>
      a.fecha.startsWith(mesActual),
    ).length;
    const ultima =
      historialFiltrado.length > 0 ? historialFiltrado[0].fecha : "—";

    return {
      hoy: hoyCount,
      semana: mesCount, // Simplificado para demo
      mes: mesCount,
      total: historialFiltrado.length,
      ultima,
    };
  }, [historialFiltrado]);

  // 7. Ocupación por Franjas Horarias (Replica obtenerOcupacionPorFranjas)
  const ocupacionFranjas = useMemo(() => {
    const hoy = getTodayStr();
    const deHoy = asistencias.filter((a) => a.fecha.startsWith(hoy));
    const franjas = [
      {
        nombre: "Mañana (6am - 12pm)",
        inicio: "06:00:00",
        fin: "12:00:00",
        icon: "sun",
      },
      {
        nombre: "Tarde (12pm - 3pm)",
        inicio: "12:00:00",
        fin: "15:00:00",
        icon: "cloud-sun",
      },
      {
        nombre: "Media Tarde (3pm - 6pm)",
        inicio: "15:00:00",
        fin: "18:00:00",
        icon: "dumbbell",
      },
      {
        nombre: "Noche (6pm - 10pm)",
        inicio: "18:00:00",
        fin: "22:00:00",
        icon: "moon",
      },
    ];

    return franjas.map((f) => {
      const total = deHoy.filter((a) => {
        const hora = a.fecha.split(" ")[1];
        return hora >= f.inicio && hora < f.fin;
      }).length;
      return { ...f, total };
    });
  }, [asistencias]);

  // ==========================================================================
  // VISTAS POR PESTAÑA
  // ==========================================================================

  const renderControlTab = () => (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      {/* CARD 1: REGISTRAR NUEVA ENTRADA */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <FontAwesome5 name="plus-circle" size={16} color="#C62828" />
          <Text style={styles.cardTitle}>Registrar nueva entrada</Text>
        </View>
        <View style={styles.cardBody}>
          <Text style={styles.label}>CLIENTE (MEMBRESÍA ACTIVA)</Text>
          <TouchableOpacity
            style={styles.selectButton}
            onPress={() => setModalClientesVisible(true)}
          >
            <Text
              style={
                selectedCliente
                  ? styles.selectTextActive
                  : styles.selectTextPlaceholder
              }
            >
              {selectedCliente
                ? selectedCliente.nombre
                : "Seleccione cliente..."}
            </Text>
            <FontAwesome5 name="chevron-right" size={14} color="#5a6e7a" />
          </TouchableOpacity>

          <View style={styles.rowInputs}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.label}>CÉDULA</Text>
              <TextInput
                style={[styles.input, styles.inputReadonly]}
                value={selectedCliente ? selectedCliente.cedula_cliente : ""}
                placeholder="Auto"
                editable={false}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.label}>HORA (ACTUAL)</Text>
              <TextInput
                style={styles.input}
                value={horaRegistro}
                onChangeText={setHoraRegistro}
                placeholder="HH:MM:SS"
              />
            </View>
          </View>

          <TouchableOpacity
            style={styles.btnPrimary}
            onPress={handleRegistrarEntrada}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <FontAwesome5 name="save" size={15} color="#fff" />
                <Text style={styles.btnPrimaryText}>Registrar Entrada</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* CARD 2: ENTRADAS DE HOY */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <FontAwesome5 name="list" size={16} color="#C62828" />
          <Text style={styles.cardTitle}>
            Entradas de hoy ({entradasHoy.length})
          </Text>
        </View>
        <View style={styles.cardBody}>
          <View style={styles.searchRow}>
            <FontAwesome5
              name="search"
              size={14}
              color="#6c757d"
              style={{ marginRight: 8 }}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar por hora, cédula o nombre..."
              value={searchHoy}
              onChangeText={setSearchHoy}
            />
            {searchHoy !== "" && (
              <TouchableOpacity onPress={() => setSearchHoy("")}>
                <FontAwesome5 name="times-circle" size={16} color="#999" />
              </TouchableOpacity>
            )}
          </View>

          {entradasHoy.length === 0 ? (
            <Text style={styles.emptyText}>
              No hay entradas registradas hoy.
            </Text>
          ) : (
            entradasHoy.map((item) => (
              <View key={item.id_asistencia} style={styles.entryRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.entryName}>{item.nombre_cliente}</Text>
                  <Text style={styles.entrySub}>
                    CI: {item.cedula_cliente} •{" "}
                    <Text style={styles.entryTime}>
                      {item.fecha.split(" ")[1]}
                    </Text>
                  </Text>
                </View>
                <View style={styles.actionGroup}>
                  <TouchableOpacity
                    style={styles.btnEdit}
                    onPress={() => abrirModalEditar(item)}
                  >
                    <FontAwesome5 name="edit" size={13} color="#1e2a3a" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.btnDelete}
                    onPress={() => abrirModalEliminar(item)}
                  >
                    <FontAwesome5 name="trash-alt" size={13} color="#fff" />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>
      </View>
    </ScrollView>
  );

  const renderHistorialTab = () => (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      {/* MÉTRICAS RESUMEN */}
      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>HOY</Text>
          <Text style={styles.statValue}>{resumenStats.hoy}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>MES</Text>
          <Text style={styles.statValue}>{resumenStats.mes}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>TOTAL</Text>
          <Text style={styles.statValue}>{resumenStats.total}</Text>
        </View>
      </View>

      <View style={[styles.statBox, { marginBottom: 14 }]}>
        <Text style={styles.statLabel}>ÚLTIMA VISITA REGISTRADA</Text>
        <Text style={[styles.statValue, { fontSize: 15 }]}>
          {resumenStats.ultima}
        </Text>
      </View>

      {/* FILTROS */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <FontAwesome5 name="filter" size={15} color="#17a2b8" />
          <Text style={styles.cardTitle}>Filtros de Historial</Text>
        </View>
        <View style={styles.cardBody}>
          <Text style={styles.label}>CLIENTE (NOMBRE O CÉDULA)</Text>
          <TextInput
            style={[styles.input, { marginBottom: 10 }]}
            placeholder="Ej: Carlos o 28456123"
            value={histTermino}
            onChangeText={setHistTermino}
          />
          <View style={styles.rowInputs}>
            <View style={{ flex: 1, marginRight: 6 }}>
              <Text style={styles.label}>DESDE (YYYY-MM-DD)</Text>
              <TextInput
                style={styles.input}
                placeholder="2026-11-01"
                value={histInicio}
                onChangeText={setHistInicio}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 6 }}>
              <Text style={styles.label}>HASTA (YYYY-MM-DD)</Text>
              <TextInput
                style={styles.input}
                placeholder="2026-11-30"
                value={histFin}
                onChangeText={setHistFin}
              />
            </View>
          </View>
          <TouchableOpacity
            style={styles.btnSecondary}
            onPress={() => {
              setHistTermino("");
              setHistInicio("");
              setHistFin("");
            }}
          >
            <Text style={styles.btnSecondaryText}>
              Ver Todo (Limpiar Filtros)
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* LISTADO HISTÓRICO */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <FontAwesome5 name="history" size={15} color="#17a2b8" />
          <Text style={styles.cardTitle}>
            Registros ({historialFiltrado.length})
          </Text>
        </View>
        <View style={styles.cardBody}>
          {historialFiltrado.map((h, idx) => {
            const [fechaP, horaP] = h.fecha.split(" ");
            return (
              <View key={h.id_asistencia} style={styles.entryRow}>
                <Text style={styles.indexBadge}>{idx + 1}</Text>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={styles.entryName}>{h.nombre_cliente}</Text>
                  <Text style={styles.entrySub}>CI: {h.cedula_cliente}</Text>
                </View>
                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.entryTime}>{horaP}</Text>
                  <Text style={styles.entrySub}>{fechaP}</Text>
                </View>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );

  const renderOcupacionTab = () => {
    const maxTotal = Math.max(...ocupacionFranjas.map((f) => f.total), 1);
    return (
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <FontAwesome5 name="chart-bar" size={16} color="#C62828" />
            <Text style={styles.cardTitle}>
              Ocupación por Franjas ({getTodayStr()})
            </Text>
          </View>
          <View style={styles.cardBody}>
            {ocupacionFranjas.map((f, i) => {
              const pct = Math.round((f.total / maxTotal) * 100);
              return (
                <View key={i} style={styles.franjaBox}>
                  <View style={styles.franjaTop}>
                    <View
                      style={{ flexDirection: "row", alignItems: "center" }}
                    >
                      <FontAwesome5
                        name={f.icon}
                        size={14}
                        color="#C62828"
                        style={{ width: 22 }}
                      />
                      <Text style={styles.franjaTitle}>{f.nombre}</Text>
                    </View>
                    <Text style={styles.franjaCount}>{f.total} entradas</Text>
                  </View>
                  <View style={styles.progressBg}>
                    <View style={[styles.progressFill, { width: `${pct}%` }]} />
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#B71C1C" barStyle="light-content" />

      {/* HEADER PRINCIPAL */}
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <FontAwesome5 name="door-open" size={20} color="#fff" />
          <Text style={styles.headerTitle}>SOFIT GYM • Asistencia</Text>
        </View>
        <View style={styles.badgeMode}>
          <Text style={styles.badgeModeText}>
            {USE_MOCK_DATA ? "MODO DEMO" : "EN LÍNEA"}
          </Text>
        </View>
      </View>

      {/* TOAST FLOTANTE */}
      {toast.visible && (
        <View
          style={[
            styles.toast,
            toast.type === "error" ? styles.toastError : styles.toastSuccess,
          ]}
        >
          <FontAwesome5
            name={
              toast.type === "error" ? "exclamation-circle" : "check-circle"
            }
            size={16}
            color="#fff"
          />
          <Text style={styles.toastText}>{toast.message}</Text>
        </View>
      )}

      {/* CONTENIDO PRINCIPAL */}
      <View style={{ flex: 1 }}>
        {activeTab === "control" && renderControlTab()}
        {activeTab === "historial" && renderHistorialTab()}
        {activeTab === "ocupacion" && renderOcupacionTab()}
      </View>

      {/* BARRA DE NAVEGACIÓN INFERIOR */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[
            styles.tabItem,
            activeTab === "control" && styles.tabItemActive,
          ]}
          onPress={() => setActiveTab("control")}
        >
          <FontAwesome5
            name="clipboard-check"
            size={18}
            color={activeTab === "control" ? "#C62828" : "#6c757d"}
          />
          <Text
            style={[
              styles.tabLabel,
              activeTab === "control" && styles.tabLabelActive,
            ]}
          >
            Control
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabItem,
            activeTab === "historial" && styles.tabItemActive,
          ]}
          onPress={() => setActiveTab("historial")}
        >
          <FontAwesome5
            name="history"
            size={18}
            color={activeTab === "historial" ? "#C62828" : "#6c757d"}
          />
          <Text
            style={[
              styles.tabLabel,
              activeTab === "historial" && styles.tabLabelActive,
            ]}
          >
            Historial
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabItem,
            activeTab === "ocupacion" && styles.tabItemActive,
          ]}
          onPress={() => setActiveTab("ocupacion")}
        >
          <FontAwesome5
            name="chart-bar"
            size={18}
            color={activeTab === "ocupacion" ? "#C62828" : "#6c757d"}
          />
          <Text
            style={[
              styles.tabLabel,
              activeTab === "ocupacion" && styles.tabLabelActive,
            ]}
          >
            Franjas
          </Text>
        </TouchableOpacity>
      </View>

      {/* ====================================================================
          MODAL 1: SELECCIONAR CLIENTE (#clienteModal)
         ==================================================================== */}
      <Modal visible={modalClientesVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeaderDanger}>
              <Text style={styles.modalHeaderTitle}>Buscar Cliente Activo</Text>
              <TouchableOpacity onPress={() => setModalClientesVisible(false)}>
                <FontAwesome5 name="times" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
            <View style={{ padding: 14, flex: 1 }}>
              <TextInput
                style={[styles.input, { marginBottom: 10 }]}
                placeholder="Cédula, nombre, correo o teléfono..."
                value={searchClienteModal}
                onChangeText={setSearchClienteModal}
              />
              <FlatList
                data={clientesFiltrados}
                keyExtractor={(item) => item.cedula_cliente}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.clientItem}
                    onPress={() => {
                      setSelectedCliente(item);
                      setModalClientesVisible(false);
                      setSearchClienteModal("");
                    }}
                  >
                    <View>
                      <Text style={styles.entryName}>{item.nombre}</Text>
                      <Text style={styles.entrySub}>
                        CI: {item.cedula_cliente} • Tel: {item.telefono}
                      </Text>
                      <Text style={styles.vencimientoText}>
                        Vence: {item.fecha_fin}
                      </Text>
                    </View>
                    <View style={styles.btnSelectBadge}>
                      <Text
                        style={{
                          color: "#fff",
                          fontSize: 12,
                          fontWeight: "700",
                        }}
                      >
                        Elegir
                      </Text>
                    </View>
                  </TouchableOpacity>
                )}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* ====================================================================
          MODAL 2: EDITAR HORA (#editarModal)
         ==================================================================== */}
      <Modal visible={modalEditarVisible} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, { height: "auto" }]}>
            <View style={styles.modalHeaderDanger}>
              <Text style={styles.modalHeaderTitle}>
                Editar Hora de Entrada
              </Text>
              <TouchableOpacity onPress={() => setModalEditarVisible(false)}>
                <FontAwesome5 name="times" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
            <View style={{ padding: 16 }}>
              <Text style={styles.label}>CÉDULA</Text>
              <TextInput
                style={[
                  styles.input,
                  styles.inputReadonly,
                  { marginBottom: 10 },
                ]}
                value={editItem.cedula}
                editable={false}
              />
              <Text style={styles.label}>CLIENTE</Text>
              <TextInput
                style={[
                  styles.input,
                  styles.inputReadonly,
                  { marginBottom: 10 },
                ]}
                value={editItem.nombre}
                editable={false}
              />
              <Text style={styles.label}>HORA (HH:MM:SS)</Text>
              <TextInput
                style={[styles.input, { marginBottom: 16 }]}
                value={editItem.hora}
                onChangeText={(txt) => setEditItem({ ...editItem, hora: txt })}
              />
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "flex-end",
                  gap: 10,
                }}
              >
                <TouchableOpacity
                  style={[styles.btnSecondary, { marginTop: 0, flex: 1 }]}
                  onPress={() => setModalEditarVisible(false)}
                >
                  <Text style={styles.btnSecondaryText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.btnPrimary, { marginTop: 0, flex: 1 }]}
                  onPress={handleGuardarEdicion}
                >
                  <Text style={styles.btnPrimaryText}>Guardar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* ====================================================================
          MODAL 3: CONFIRMAR ELIMINACIÓN (#eliminarModal)
         ==================================================================== */}
      <Modal visible={modalEliminarVisible} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContainer, { height: "auto" }]}>
            <View style={styles.modalHeaderDanger}>
              <Text style={styles.modalHeaderTitle}>Confirmar Eliminación</Text>
              <TouchableOpacity onPress={() => setModalEliminarVisible(false)}>
                <FontAwesome5 name="times" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
            <View style={{ padding: 20, alignItems: "center" }}>
              <FontAwesome5
                name="exclamation-triangle"
                size={38}
                color="#dc3545"
              />
              <Text
                style={{ fontWeight: "700", fontSize: 16, marginVertical: 12 }}
              >
                ¿Está seguro de eliminar esta entrada?
              </Text>
              {deleteItem && (
                <View style={styles.deleteSummary}>
                  <Text style={styles.deleteText}>
                    <Text style={{ fontWeight: "700" }}>Hora:</Text>{" "}
                    {deleteItem.fecha.split(" ")[1]}
                  </Text>
                  <Text style={styles.deleteText}>
                    <Text style={{ fontWeight: "700" }}>Cédula:</Text>{" "}
                    {deleteItem.cedula_cliente}
                  </Text>
                  <Text style={styles.deleteText}>
                    <Text style={{ fontWeight: "700" }}>Cliente:</Text>{" "}
                    {deleteItem.nombre_cliente}
                  </Text>
                </View>
              )}
              <View
                style={{
                  flexDirection: "row",
                  gap: 10,
                  marginTop: 18,
                  width: "100%",
                }}
              >
                <TouchableOpacity
                  style={[styles.btnSecondary, { marginTop: 0, flex: 1 }]}
                  onPress={() => setModalEliminarVisible(false)}
                >
                  <Text style={styles.btnSecondaryText}>Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.btnPrimary,
                    { marginTop: 0, flex: 1, backgroundColor: "#dc3545" },
                  ]}
                  onPress={handleConfirmarEliminar}
                >
                  <Text style={styles.btnPrimaryText}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// ============================================================================
// ESTILOS (Paleta Rojo #C62828 y tarjetas redondeadas de tu vista PHP)
// ============================================================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  header: {
    backgroundColor: "#C62828",
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 10,
  },
  badgeMode: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeModeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },
  scrollContent: {
    padding: 14,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#edf2f7",
    overflow: "hidden",
    elevation: 2,
  },
  cardHeader: {
    backgroundColor: "#fafbfc",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#edf2f7",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1e2a3a",
  },
  cardBody: {
    padding: 16,
  },
  label: {
    fontSize: 11,
    fontWeight: "700",
    color: "#5a6e7a",
    marginBottom: 5,
    letterSpacing: 0.5,
  },
  selectButton: {
    borderWidth: 1,
    borderColor: "#cfdfe8",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  selectTextPlaceholder: {
    color: "#8898aa",
    fontSize: 14,
  },
  selectTextActive: {
    color: "#1e2a3a",
    fontWeight: "600",
    fontSize: 14,
  },
  rowInputs: {
    flexDirection: "row",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cfdfe8",
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#1e2a3a",
    backgroundColor: "#fff",
  },
  inputReadonly: {
    backgroundColor: "#f1f5f9",
    color: "#5a6e7a",
  },
  btnPrimary: {
    backgroundColor: "#C62828",
    borderRadius: 14,
    paddingVertical: 13,
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  btnPrimaryText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
  btnSecondary: {
    backgroundColor: "#6c757d",
    borderRadius: 14,
    paddingVertical: 11,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  btnSecondaryText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#cfdfe8",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#1e2a3a",
  },
  emptyText: {
    textAlign: "center",
    color: "#8898aa",
    paddingVertical: 20,
  },
  entryRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#eef2f6",
  },
  entryName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1e2a3a",
  },
  entrySub: {
    fontSize: 12,
    color: "#5a6e7a",
    marginTop: 2,
  },
  entryTime: {
    fontWeight: "700",
    color: "#C62828",
    fontSize: 13,
  },
  actionGroup: {
    flexDirection: "row",
    gap: 6,
  },
  btnEdit: {
    backgroundColor: "#ffc107",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 14,
  },
  btnDelete: {
    backgroundColor: "#dc3545",
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 14,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#edf2f7",
  },
  statLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#5a6e7a",
    marginBottom: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#C62828",
  },
  indexBadge: {
    backgroundColor: "#f1f5f9",
    color: "#5a6e7a",
    fontWeight: "700",
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  franjaBox: {
    marginBottom: 16,
  },
  franjaTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  franjaTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1e2a3a",
  },
  franjaCount: {
    fontSize: 13,
    fontWeight: "700",
    color: "#C62828",
  },
  progressBg: {
    height: 10,
    backgroundColor: "#f1f5f9",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#C62828",
    borderRadius: 10,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#edf2f7",
    paddingVertical: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 4,
  },
  tabItemActive: {
    borderTopWidth: 2,
    borderTopColor: "#C62828",
  },
  tabLabel: {
    fontSize: 11,
    color: "#6c757d",
    marginTop: 4,
    fontWeight: "600",
  },
  tabLabelActive: {
    color: "#C62828",
    fontWeight: "700",
  },
  toast: {
    position: "absolute",
    top: 70,
    left: 16,
    right: 16,
    zIndex: 999,
    padding: 13,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    elevation: 6,
  },
  toastSuccess: {
    backgroundColor: "#2e7d32",
  },
  toastError: {
    backgroundColor: "#c62828",
  },
  toastText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 13,
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 16,
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderRadius: 20,
    height: "75%",
    overflow: "hidden",
  },
  modalHeaderDanger: {
    backgroundColor: "#C62828",
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modalHeaderTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  clientItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eef2f6",
  },
  vencimientoText: {
    fontSize: 11,
    color: "#2e7d32",
    fontWeight: "600",
    marginTop: 2,
  },
  btnSelectBadge: {
    backgroundColor: "#6c757d",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  deleteSummary: {
    backgroundColor: "#f8f9fa",
    padding: 14,
    borderRadius: 12,
    width: "100%",
  },
  deleteText: {
    fontSize: 13,
    color: "#1e2a3a",
    marginBottom: 4,
  },
});
