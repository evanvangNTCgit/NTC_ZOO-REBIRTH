const { MongoClient, ObjectId } = require("mongodb");
require("dotenv").config();
const uri = process.env.MongoConnectionString;

const Contact = require("./contactClass");

class ContactService {
  constructor() {
    this.MongoClient = new MongoClient(uri);
  }

  async sendContactForm({ name, email, phone, message }) {
    try {
      await this.MongoClient.connect();
      const db = this.MongoClient.db("my-zoo");
      const collection = db.collection("messages");

      const newContact = new Contact(name, email, phone, message);

      console.table(newContact);

      await collection.insertOne(newContact);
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