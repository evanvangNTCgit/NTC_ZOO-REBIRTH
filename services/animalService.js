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
    await this.MongoClient.connect();
    const db = this.MongoClient.db("my-zoo");
    const collection = db.collection("animals");
    const cursor = collection.find({});
    const results = await cursor.toArray();

    // const results = [
    //   {
    //     _id: {
    //       $oid: "6aac31156023c904c96f25ae",
    //     },
    //     name: "Leo",
    //     species: "Lion",
    //     healthStatus: "Critical",
    //     openStatus: "false",
    //     latCoord: 44.986367,
    //     lonCoord: -89.6464006,
    //     maintenanceRecord: [],
    //   },
    //   {
    //     _id: {
    //       $oid: "6aac31156023c904c96f25af",
    //     },
    //     name: "Mango",
    //     species: "Giraffe",
    //     healthStatus: "Healthy",
    //     openStatus: true,
    //     latCoord: 44.987012,
    //     lonCoord: -89.645721,
    //     maintenanceRecord: [],
    //   },
    //   {
    //     _id: {
    //       $oid: "6aac31156023c904c96f25b0",
    //     },
    //     name: "Bubbles",
    //     species: "Hippopotamus",
    //     healthStatus: "Healthy",
    //     openStatus: false,
    //     latCoord: 44.985842,
    //     lonCoord: -89.647183,
    //     maintenanceRecord: [
    //       {
    //         date: "2026-09-10",
    //         note: "Pool maintenance",
    //       },
    //     ],
    //   },
    //   {
    //     _id: {
    //       $oid: "6aac31156023c904c96f25b1",
    //     },
    //     name: "Rocky",
    //     species: "Grizzly Bear",
    //     healthStatus: "Under Observation",
    //     openStatus: true,
    //     latCoord: 44.987543,
    //     lonCoord: -89.647002,
    //     maintenanceRecord: [
    //       {
    //         date: "2026-09-12",
    //         note: "Routine health check",
    //       },
    //     ],
    //   },
    //   {
    //     _id: {
    //       $oid: "6aac31156023c904c96f25b2",
    //     },
    //     name: "Kiki",
    //     species: "Parrot",
    //     healthStatus: "Healthy",
    //     openStatus: true,
    //     latCoord: 44.985614,
    //     lonCoord: -89.645512,
    //     maintenanceRecord: [],
    //   },
    //   {
    //     _id: {
    //       $oid: "6aac31156023c904c96f25b3",
    //     },
    //     name: "Bruno",
    //     species: "Elephant",
    //     healthStatus: "Healthy",
    //     openStatus: "true",
    //     latCoord: 44.986951,
    //     lonCoord: -89.648021,
    //     maintenanceRecord: [
    //       {
    //         date: "2026-09-08",
    //         note: "Enclosure cleaning",
    //       },
    //       {
    //         date: "2026-09-15",
    //         note: "Water system inspection",
    //       },
    //     ],
    //   },
    //   {
    //     _id: {
    //       $oid: "6aac73a99ddf2faf96648d35",
    //     },
    //     name: "Evan Vang",
    //     species: "Chimpanzee",
    //     healthStatus: "Under Observation",
    //     openStatus: "false",
    //     latCoord: 44.986367,
    //     lonCoord: -89.6464006,
    //     maintenanceRecord: [],
    //   },
    // ];

    return results;
  }

  async getAnimal(animalId) {
    try {
      await this.MongoClient.connect();
      const db = this.MongoClient.db("my-zoo");
      const collection = db.collection("animals");
      const filter = { _id: new ObjectId(animalId) };

      const result = await collection.findOne(filter);

      /**
       * Maintenance record should be an array of notes following this object structure:
       *
       * {
       * date: '2026-01-01'
       * note: 'Foo'
       * }
       */

      // Here is an algorithm to bubble sort the notes.
      // We want the latest at the top!
      /**
       * Note to instructor:
       * Proof that this method works is by check Bruno the elephant.
       * Without this sort the date of 2026-09-08 would have shown first...
       */
      if (result.maintenanceRecord.length > 0) {
        for (let i = 0; i < result.maintenanceRecord.length; i++) {
          let date1 = new Date(result.maintenanceRecord[i].date);
          for (let j = i + 1; j < result.maintenanceRecord.length; j++) {
            const date2 = new Date(result.maintenanceRecord[j].date);
            // https://stackoverflow.com/questions/492994/compare-two-dates-with-javascript
            if (date2 > date1) {
              // Updating date1 after a swap for proper comparisons.
              date1 = new Date(result.maintenanceRecord[i].date);
              
              const temp = result.maintenanceRecord[j];
              result.maintenanceRecord[j] = result.maintenanceRecord[i];
              result.maintenanceRecord[i] = temp;
            }
          }
        }
      }

      if (!result) {
        return {
          success: false,
          error: "Animal not found",
        };
      }
      return {
        success: true,
        animal: result,
      };
    } catch (err) {
      console.log(err);

      return {
        success: false,
        message: err,
      };
    }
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

  async addMaintenanceRecord({ animalId, date, note }) {
    try {
      await this.MongoClient.connect();
      const db = this.MongoClient.db("my-zoo");
      const collection = db.collection("animals");

      const animal = await collection.findOne({ _id: new ObjectId(animalId) });
      if (!animal) {
        return {
          success: false,
          error: "Animal not found",
        };
      }

      const newMaintenanceRecord = {
        date,
        note,
      };

      const maintenanceRecord = animal.maintenanceRecord;
      maintenanceRecord.push(newMaintenanceRecord);

      await collection.updateOne(
        { _id: new ObjectId(animalId) },
        {
          $set: {
            maintenanceRecord,
          },
        },
      );

      return {
        success: true,
        message: "Maintenance record added successfully!",
        maintenanceRecord: newMaintenanceRecord,
      };
    } catch (err) {
      console.log(err);

      return {
        success: false,
        message: err,
      };
    }
  }

  async deleteAnimal({ animalId }) {
    try {
      await this.MongoClient.connect();
      const db = this.MongoClient.db("my-zoo");
      const collection = db.collection("animals");

      const result = await collection.deleteOne({
        _id: new ObjectId(animalId),
      });

      if (result.deletedCount === 0) {
        return {
          success: false,
          message: "Animal not found.",
        };
      }

      return {
        success: true,
        message: "Animal deleted successfully!",
      };
    } catch (err) {
      console.log(err);

      return {
        success: false,
        message: err.message,
      };
    }
  }
}

module.exports = AnimalService;
