const { MongoClient, ObjectId } = require("mongodb");
require("dotenv").config();
const uri = process.env.MongoConnectionString;

class ReviewService {
  constructor() {
    this.MongoClient = new MongoClient(uri);
  }

  async sendReview({ rating, message }) {
    try {
      await this.MongoClient.connect();
      const db = this.MongoClient.db("my-zoo");
      const collection = db.collection("reviews");

      const result = await collection.insertOne({
        rating,
        message,
      });

      if (result.acknowledged) {
        return {
          success: true,
          message: "Successfully registered member!",
        };
      } else {
        return {
          success: false,
          message: "Database error, please try again later.",
        };
      }
    } catch (err) {
      console.log(err);

      return {
        success: false,
        message: err,
      };
    }
  }

  async getReviews() {
    await this.MongoClient.connect();
    const db = this.MongoClient.db("my-zoo");
    const collection = db.collection("reviews");
    const cursor = collection.find({});
    const results = await cursor.toArray();

    return results;
  }
}

module.exports = ReviewService;
