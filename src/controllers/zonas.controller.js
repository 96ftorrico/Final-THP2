import ZonaService from "../services/zonas.service.js";

class ZonaController {
  constructor() {
    this.zonas = new ZonaService();
  }

  getZonas = (req, res, next) => {
    try {
      const result = this.zonas.getZonas();

      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}

export default ZonaController;