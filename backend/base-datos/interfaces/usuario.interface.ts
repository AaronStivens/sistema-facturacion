export interface IUsuario {
  id_usuario: number;
  nombre: string;
  correo: string;
  contrasena: string;
  rol: string;
  activo: boolean;
  fecha_creacion: Date;
}
