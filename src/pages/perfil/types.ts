export type Perfil = {
  cedula: string;
  nombre: string;
  correo: string;
  celular: string;
  direccion: string;
};

/** El formulario edita todos los datos salvo la cédula (identidad). */
export type PerfilFormValues = Perfil;
