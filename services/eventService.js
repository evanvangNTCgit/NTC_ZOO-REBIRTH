require("dotenv").config();
const { ObjectId } = require("mongodb");
const sqlite3 = require("sqlite3");
const Event = require("./eventClass");

const dbName = process.env.DatabaseName;

class EventService {
  async #withDatabase(operation) {
    const db = new sqlite3.Database(`./${dbName}`);

    try {
      await new Promise((resolve, reject) => {
        db.run(
          `CREATE TABLE IF NOT EXISTS events (
            _id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            description TEXT NOT NULL DEFAULT '',
            date TEXT NOT NULL,
            time TEXT NOT NULL DEFAULT '',
            location TEXT NOT NULL DEFAULT '',
            imageUrl TEXT NOT NULL DEFAULT ''
          )`,
          (err) => (err ? reject(err) : resolve()),
        );
      });

      return await operation(db);
    } finally {
      await new Promise((resolve) => db.close(() => resolve()));
    }
  }

  async makeEvent({ title, description, desc, date, time = "", location = "" }) {
    return this.#withDatabase(async (db) => {
      const eventId = new ObjectId().toString();
      await new Promise((resolve, reject) => {
        db.run(
          `INSERT INTO events (_id, title, description, date, time, location)
           VALUES (?, ?, ?, ?, ?, ?)`,
          [eventId, title, description ?? desc ?? "", date, time, location],
          (err) => (err ? reject(err) : resolve()),
        );
      });

      return { success: true, message: "Event successfully created!" };
    });
  }

  async getEvents() {
    return this.#withDatabase(async (db) => {
      const rows = await new Promise((resolve, reject) => {
        db.all(
          `SELECT _id, title, description, date, time, location
           FROM events ORDER BY date, time`,
          (err, results) => (err ? reject(err) : resolve(results)),
        );
      });

      return rows.map((row) => new Event(row));
    });
  }

  async deleteEvent({ eventId }) {
    return this.#withDatabase(async (db) => {
      const changes = await new Promise((resolve, reject) => {
        db.run(`DELETE FROM events WHERE _id = ?`, [eventId], function (err) {
          if (err) return reject(err);
          resolve(this.changes);
        });
      });

      return changes > 0
        ? { success: true, message: "Event deleted successfully." }
        : { success: false, message: "Event was not found." };
    });
  }
}

module.exports = EventService;
