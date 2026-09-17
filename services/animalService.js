const { MongoClient } = require("mongodb");

const Anim = require("./animalClass");

require("dotenv").config();
const uri = process.env.MongoConnectionString;

/**
 * A service class that can work as a way to access animal data from MongoDB.
 */
class AnimalService {
  constructor(string) {
    this.MongoClient = new MongoClient(uri);
  }

  async getAnimals() {
    // return this.animals;

    await this.MongoClient.connect();
    const db = this.MongoClient.db("my-zoo");
    const collection = db.collection("animals");
    const cursor = collection.find({});
    const results = await cursor.toArray();

    return results;
  }

  async updateAnimalStatus({ id, openStatus, healthStatus }) {
    return {
      success: false,
      message:
        "Animal status updates are not implemented yet. Database operations will be added later.",
      id,
      openStatus,
      healthStatus,
    };
  }

  async addAnimal({
    name,
    species,
    healthStatus = "Healthy",
    openStatus = true,
  }) {
    return {
      success: false,
      message:
        "Adding animals is not implemented yet. Database operations will be added later.",
      newAnimal: {
        name,
        species,
        healthStatus,
        openStatus,
      },
    };
  }
}

module.exports = AnimalService;
