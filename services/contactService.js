const { MongoClient, ObjectId } = require("mongodb");
require("dotenv").config();
const sqlite3 = require("sqlite3");
const dbName = process.env.DatabaseName;
const uri = process.env.MongoConnectionString;

const Contact = require("./contactClass");

class ContactService {
  constructor() {
    this.MongoClient = new MongoClient(uri);
  }

  async sendContactForm({ name, email, phone, message }) {
    try {
      const db = new sqlite3.Database(`./${dbName}`);

      const result = await new Promise((resolve, reject) => {
        db.run(
          `INSERT INTO messages (_id, name, email, phone, message) VALUES (?, ?, ?, ?, ?)`,
          [new ObjectId().toString() ,name, email, phone, message],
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
        message: "Contact form submitted successfully",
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

module.exports = ContactService;
