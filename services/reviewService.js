const { MongoClient, ObjectId } = require("mongodb");
require("dotenv").config();
const sqlite3 = require("sqlite3");
const dbName = process.env.DatabaseName;
const uri = process.env.MongoConnectionString;

class ReviewService {
  constructor() {
    this.MongoClient = new MongoClient(uri);
  }

  async sendReview({ rating, message }) {
    try {
      const db = new sqlite3.Database(`./${dbName}`);

      const result = await new Promise((resolve, reject) => {
        db.run(
          `INSERT INTO reviews (rating, message) VALUES (?, ?)`,
          [rating, message],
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
        message: "Review submitted successfully!",
      };
    } catch (err) {
      console.log(err);

      return {
        success: false,
        message: err,
      };
    }
  }

  async getReviews() {
    try {
      const db = new sqlite3.Database(`./${dbName}`);

      const result = await new Promise((resolve, reject) => {
        db.all(`SELECT * FROM reviews`, (err, rows) => {
          if (err) {
            console.error(err);
            reject();
          }
          resolve(rows);
        });
      });

      // This removes special line characters from the string
      // So for example Foo\\nBar -> Foo Bar
      const sanitizedRows = result.map((row) => ({
        rating: row.rating,
        message: row.message.replace(/(\\r\\n|\\r|\\n)/g, ' ').trim().replace(),
      }));

      console.table(sanitizedRows);

      return sanitizedRows;
    } catch (err) {
      console.log(err);

      return {
        success: false,
        message: err,
      };
    }
  }
}

module.exports = ReviewService;
