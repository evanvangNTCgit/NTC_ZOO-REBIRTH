const { MongoClient, ObjectId } = require("mongodb");
const sqlite3 = require("sqlite3");
const dbName = process.env.DatabaseName;

const Anim = require("./animalClass");
const Animal = require("./animalClass");

require("dotenv").config();
const uri = process.env.MongoConnectionString;

/**
 * A service class that can work as a way to access animal data from MongoDB.
 */
class AnimalService {
  constructor() {
    this.MongoClient = new MongoClient(uri);
  }

  // https://www.sqlitetutorial.net/sqlite-nodejs/query/
  async getAnimals() {
    const db = new sqlite3.Database(`./${dbName}`);

    try {
      const sql = "SELECT * FROM animals";

      // Get all animal records.
      const rows = await new Promise((resolve, reject) => {
        db.all(sql, (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      });

      // Create an Animal instance for each database row.
      const animals = await Promise.all(
        rows.map(async (row) => {
          // Retrieve notes associated with this animal.
          const notes = await this.getAnimalNotesArray(row._id);

          return new Animal(
            row._id,
            row.name,
            row.species,
            row.healthStatus,
            row.openStatus == "true",
            Number(row.latCoord),
            Number(row.lonCoord),
            notes,
          );
        }),
      );

      return animals;
    } catch (err) {
      console.error("Failed to retrieve animals:", err);
      throw err;
    }
  }

  /**
   * Constructs an array of notes for the animal based on ID.
   * @param {string} animalId id of animal to find notes for
   * @returns
   */
  async getAnimalNotesArray(animalId) {
    const db = new sqlite3.Database(`./${dbName}`);

    try {
      const sql = "SELECT * FROM notes WHERE animalId = ?";

      const rows = await new Promise((resolve, reject) => {
        db.all(sql, [animalId], (err, rows) => {
          if (err) return reject(err);
          resolve(rows);
        });
      });

      return rows.map((row) => ({
        date: row.date,
        note: row.note,
      }));
    } catch (err) {
      console.error("Failed to retrieve animals:", err);
      throw err;
    }
  }

  async getAnimal(animalId) {
    try {
      const db = new sqlite3.Database(`./${dbName}`);

      // Must use in parameter place holder, confuses MongoDB ID for SQL query.
      const sql = `SELECT * FROM animals WHERE _id = ?`;
      const result = await new Promise((resolve, reject) => {
        db.all(sql, [animalId], async (err, rows) => {
          if (err) {
            reject(err);
            return;
          }

          if (rows.length > 0) {
            const row = rows[0];
            const notesArray = await this.getAnimalNotesArray(row._id);

            const animal = new Animal(
              row._id,
              row.name,
              row.species,
              row.healthStatus,
              row.openStatus,
              row.latCoord,
              row.lonCoord,
              notesArray,
            );

            resolve(animal);
            return;
          }

          resolve(null);
        });
      });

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
      if (result.maintenanceRecord.length > 1) {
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
      const sql = `UPDATE animals SET openStatus = ?, healthStatus = ? WHERE _id = ?`;
      const db = new sqlite3.Database(`./${dbName}`);

      const result = await new Promise((resolve, reject) => {
        db.run(sql, [openStatus, healthStatus, id], (err) => {
          if (err) {
            console.error(err);
            reject(err);
          }
          resolve();
        });
      });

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
    latCoord = 44.985842,
    lonCoord = -89.647183,
  }) {
    try {
      const id = new ObjectId();
      const sql = `INSERT INTO animals (_id, name, species, healthStatus, openStatus, latCoord, lonCoord)
                    VALUES (?, ?, ?, ?, ?, ?, ?)`;
      const db = new sqlite3.Database(`./${dbName}`);

      const result = await new Promise((resolve, reject) => {
        db.run(
          sql,
          [id.toString(), name, species, healthStatus, openStatus, latCoord, lonCoord],
          (err) => {
            if (err) {
              console.error(err);
              reject();
            }
            resolve();
          },
        );
      });

      return {
        success: true,
        message: "Animal added successfully.",
        newAnimal: {
          name,
          species,
          healthStatus,
          openStatus,
          latCoord,
          lonCoord,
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
      const db = new sqlite3.Database(`./${dbName}`);

      const result = await new Promise((resolve, reject) => {
        db.run(
          `INSERT INTO notes (date, note, animalId) VALUES (?, ?, ?)`,
          [date, note, animalId],
          (err) => {
            if (err) {
              console.error(err);
              reject();
            }
            resolve();
          },
        );
      });

      return {
        success: true,
        message: "Maintenance record added successfully!",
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
      const db = new sqlite3.Database(`./${dbName}`);

      const result = await new Promise((resolve, reject) => {
        db.run(`DELETE FROM animals WHERE _id = ?`, [animalId], (err) => {
          if (err) {
            console.error(err);
            reject();
          }
          resolve();
        });
      });

      return {
        success: true,
        message: "Animal deleted successfully!",
      };
    } catch (err) {
      console.log(err);

      return {
        success: false,
        message: err,
      };
    }
  }
}

module.exports = AnimalService;
