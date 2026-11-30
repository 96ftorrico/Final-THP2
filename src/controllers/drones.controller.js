import DronService from "../services/drones.service.js";

class DronController {
  constructor() {
    this.drones = new DronService();
  }

  postDron = async (req, res, next) => {
    try {
      const result = await this.drones.postDron(req.body);

      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  getDrones = async (req, res, next) => {
    try {
      const result = await this.drones.getDrones();

      return res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}

export default DronController;
