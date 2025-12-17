/**
 * Modelo que representa un cliente
 */
export interface Cliente {
  idCliente: number;
  tipoDoc: string;
  documento: string;
  apellido: string;
  nombres: string;
  domicilio?: string;
  idLocalidad: number;
  telefonoFijo?: string;
  telefonoCelular?: string;
  facebook?: string;
  twitter?: string;
}

/**
 * Modelo que representa una localidad
 */
export interface Localidad {
  idLocalidad: number;
  localidad: string;
}




