import express from "express";
import ZonaController from "../controllers/zonas.controller.js";

class Router {
  constructor() {
    this.router = express.Router();
    this.zonas = new ZonaController();
  }

  startRoutes() {
    this.router.get("/zonas/all", this.zonas.getZonas);

    return this.router;
  }
}

export default Router;