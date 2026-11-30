import Dron from "./DAO/drones.model.js";


class Factory {
  static getDron() {
    return new Dron();
  }

}

export default Factory;