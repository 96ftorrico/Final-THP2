import mongo from "../connections/mongodb.js";

class Dron {
  constructor() {
    this.db = mongo.db;
  }

  postDron = async (lectura) => {
    const result = await this.db
      .collection("ort_final_tp2")
      .updateOne(
        { id: lectura.id },
        { $set: lectura, fechaActualizacion: new Date() },
        { upsert: true }
      );

    return result.acknowledged;
  };

    getDrones = async () => {
    return await this.db
      .collection("ort_final_tp2")
      .find({})
      .toArray();
  };
}

export default Dron;