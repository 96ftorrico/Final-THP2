import express from "express";
import DronController from "../controllers/drones.controller.js";
import schemaLectura from "../validations/schemaDron.js";
import { validate } from "../validations/validate.js";

class Router {
  constructor() {
    this.router = express.Router();
    this.drones = new DronController();
  }

  startRoutes() {

    this.router.post(
      "/drones/add",
      validate(schemaLectura),
      this.drones.postDron
    );

    this.router.get("/drones/all", this.drones.getDrones);

    return this.router;
  }
}

export default Router;