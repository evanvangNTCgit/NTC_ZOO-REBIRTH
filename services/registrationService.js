const { MongoClient, ObjectId } = require("mongodb");
require("dotenv").config();
const uri = process.env.MongoConnectionString;

const Member = require("./memberClass");

class RegistrationService {
  constructor() {
    this.MongoClient = new MongoClient(uri);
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
      await this.MongoClient.connect();
      const db = this.MongoClient.db("my-zoo");
      const collection = db.collection("members");

      const newMember = new Member(
        name,
        email,
        membershipType,
        startdate,
        emergencyname,
        emergencyemail,
        emergencyphone,
      );

      console.table(newMember);

      await collection.insertOne(newMember);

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
