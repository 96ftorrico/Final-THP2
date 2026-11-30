import Factory from "../models/Factory.js";
import { evaluarAlerta } from "../utils/alertas.js";

class DronService {
  constructor() {
    this.drones = Factory.getDron();
  }

  postDron = async (lectura) => {
    const guardado = await this.drones.postDron(lectura);

    if (!guardado) {
      return { guardado: false };
    }

    const alerta = evaluarAlerta(lectura);

    return {
      guardado: true,
      alerta,
    };
  };

  getDrones = async () => {
    return await this.drones.getDrones();
  };
}

export default DronService;
