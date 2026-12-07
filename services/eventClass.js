class Event {
  constructor({
    _id,
    title,
    description = "",
    date,
    time = "",
    location = "",
  }) {
    this._id = _id;
    this.title = title;
    this.description = description;
    this.date = date;
    this.time = time;
    this.location = location;
  }
}

module.exports = Event;