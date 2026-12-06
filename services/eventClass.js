class Event {
  constructor({
    _id,
    title,
    description = "",
    date,
    time = "",
    location = "",
    imageUrl = "",
  }) {
    this._id = _id;
    this.title = title;
    this.description = description;
    this.date = date;
    this.time = time;
    this.location = location;
    this.imageUrl = imageUrl;
  }
}

module.exports = Event;