import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Toast } from "@/components/ui/Toast";

import { CELULAR_PATTERN, CORREO_PATTERN, DIRECCION_MAX_LENGTH, NOMBRE_MIN_LENGTH } from "./data";
import { styles } from "./styles";
import type { PerfilFormValues } from "./types";
import { usePerfil } from "./usePerfil";

function getInitials(nombre: string) {
  return nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}

export function ProfileScreen() {
  const { perfil, guardarPerfil } = usePerfil();
  const [editando, setEditando] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { control, handleSubmit, reset } = useForm<PerfilFormValues>({
    defaultValues: perfil,
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  useEffect(() => {
    if (!toastMessage) return;

    const timeout = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(timeout);
  }, [toastMessage]);

  const iniciarEdicion = () => {
    reset(perfil);
    setEditando(true);
  };

  const cancelarEdicion = () => {
    reset(perfil);
    setEditando(false);
  };

  const guardar = (valores: PerfilFormValues) => {
    const guardado = guardarPerfil(valores);
    reset(guardado);
    setEditando(false);
    setToastMessage("Perfil actualizado correctamente");
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <Card bodyStyle={styles.summaryBody}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitials(perfil.nombre)}</Text>
          </View>
          <View style={styles.summaryInfo}>
            <Text style={styles.summaryName}>{perfil.nombre}</Text>
            <Text style={styles.summaryDetail}>CI: {perfil.cedula}</Text>
            <Text style={styles.summaryDetail}>
              {editando ? "Editando datos" : "Miembro activo"}
            </Text>
          </View>
        </Card>

        <Card icon="user-edit" title="Datos personales">
          <Controller
            control={control}
            name="nombre"
            rules={{
              required: "El nombre es obligatorio",
              minLength: {
                value: NOMBRE_MIN_LENGTH,
                message: `Mínimo ${NOMBRE_MIN_LENGTH} caracteres`,
              },
            }}
            render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
              <Input
                label="NOMBRE COMPLETO"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                readOnly={!editando}
                error={error?.message}
                placeholder="Ej: Carlos Mendoza"
                autoCapitalize="words"
                containerStyle={styles.spacedField}
              />
            )}
          />

          <Controller
            control={control}
            name="cedula"
            render={({ field: { value } }) => (
              <Input label="CÉDULA" value={value} readOnly containerStyle={styles.spacedField} />
            )}
          />

          <Controller
            control={control}
            name="correo"
            rules={{
              required: "El correo es obligatorio",
              pattern: {
                value: CORREO_PATTERN,
                message: "Ingrese un correo válido (ej: nombre@dominio.com)",
              },
            }}
            render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
              <Input
                label="CORREO"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                readOnly={!editando}
                error={error?.message}
                placeholder="nombre@dominio.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                containerStyle={styles.spacedField}
              />
            )}
          />

          <Controller
            control={control}
            name="celular"
            rules={{
              required: "El celular es obligatorio",
              pattern: {
                value: CELULAR_PATTERN,
                message: "Use el formato 0414-1234567",
              },
            }}
            render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
              <Input
                label="CELULAR"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                readOnly={!editando}
                error={error?.message}
                placeholder="0414-1234567"
                keyboardType="phone-pad"
                containerStyle={styles.spacedField}
              />
            )}
          />

          <Controller
            control={control}
            name="direccion"
            rules={{
              maxLength: {
                value: DIRECCION_MAX_LENGTH,
                message: `Máximo ${DIRECCION_MAX_LENGTH} caracteres`,
              },
            }}
            render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
              <Input
                label="DIRECCIÓN"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                readOnly={!editando}
                error={error?.message}
                placeholder="Opcional"
                multiline
                maxLength={DIRECCION_MAX_LENGTH}
                style={styles.inputMultiline}
              />
            )}
          />
        </Card>

        {editando ? (
          <View style={styles.actionsRow}>
            <Button
              label="Guardar cambios"
              icon="save"
              onPress={handleSubmit(guardar)}
              style={styles.actionButton}
            />
            <Button
              label="Cancelar"
              variant="secondary"
              onPress={cancelarEdicion}
              style={styles.actionButton}
            />
          </View>
        ) : (
          <Button label="Editar perfil" icon="pen" onPress={iniciarEdicion} />
        )}
      </ScrollView>

      <Toast visible={Boolean(toastMessage)} message={toastMessage ?? ""} type="success" />
    </KeyboardAvoidingView>
  );
}
