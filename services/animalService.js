const { MongoClient, ObjectId } = require("mongodb");

const Anim = require("./animalClass");

require("dotenv").config();
const uri = process.env.MongoConnectionString;

/**
 * A service class that can work as a way to access animal data from MongoDB.
 */
class AnimalService {
  constructor() {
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
    try {
      await this.MongoClient.connect();
      const db = this.MongoClient.db("my-zoo");
      const collection = db.collection("animals");

      console.log(openStatus);

      // const animal = await collection.findOne({
      //   _id: new ObjectId(id),
      // });

      // if (animal === null) {
      //   return {
      //     success: false,
      //     message: "Failed to find animal to update, Please refresh list.",
      //   };
      // }

      await collection.updateOne(
        { _id: new ObjectId(id) },
        {
          $set: {
            openStatus: openStatus,
            healthStatus: healthStatus,
          },
        },
      );

      return {
        success: true,
        message: "Successfull update!",
        id,
        openStatus,
        healthStatus,
      };
    } catch (err) {
      console.log(err);

      return {
        success: false,
        message: err,
      };
    }
  }

  async addAnimal({
    name,
    species,
    healthStatus = "Healthy",
    openStatus = true,
  }) {
    try {
      await this.MongoClient.connect();
      const db = this.MongoClient.db("my-zoo");
      const collection = db.collection("animals");

      const newAnimal = new Anim(name, species, healthStatus, openStatus);

      await collection.insertOne(newAnimal);

      return {
        success: true,
        message: "Animal added successfully.",
        newAnimal: {
          name,
          species,
          healthStatus,
          openStatus,
        },
      };
    } catch (error) {
      console.log(error);

      return {
        success: false,
        message: error,
      };
    }
  }
}

module.exports = AnimalService;
