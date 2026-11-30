import { ZONAS } from "../constants/zonas.js";
import { distanciaGPS } from "./distanciaGPS.js";

export const evaluarAlerta = (dron) => {

  const zonasDetectadas = ZONAS.map(zona => ({
    ...zona,
    distancia: distanciaGPS(
      dron.latitud,
      dron.longitud,
      zona.latitud,
      zona.longitud
    )
  }))
  .filter(zona =>
    zona.distancia < 120 &&
    dron.altura < zona.alturaMaxima
  )
  .sort((a, b) => a.distancia - b.distancia);

  const zona = zonasDetectadas[0];

  if (!zona) {
    return null;
  }

  return {
    idZona: zona.idZona,
    nombre: zona.nombre,
    distanciaGPS: zona.distancia,
    altura: dron.altura
  };
};