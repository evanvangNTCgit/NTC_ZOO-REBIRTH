const { MongoClient, ObjectId } = require("mongodb");
require("dotenv").config();
const sqlite3 = require("sqlite3");
const dbName = process.env.DatabaseName;

const Member = require("./memberClass");

class RegistrationService {
  constructor() {
  }

  async registerMember({
    name,
    email,
    membershipType,
    startdate,
    emergencyname,
    emergencyemail,
    emergencyphone,
  }) {
    try {
      const db = new sqlite3.Database(`./${dbName}`);

      const result = await new Promise((resolve, reject) => {
        db.run(
          `INSERT INTO members (_id, name, email, membershipType, startdate, emergencyFirstName, emergencyemail, emergencyPhoneNumber) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            new ObjectId().toString(),
            name,
            email,
            membershipType,
            startdate,
            emergencyname,
            emergencyemail,
            emergencyphone,
          ],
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
        message: "Successfully registered member!",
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

module.exports = RegistrationService;
