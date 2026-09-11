// https://stackoverflow.com/questions/32657516/how-to-properly-export-an-es6-class-in-node-4
// Animal class to use...
module.exports = class Animal {
  #healthStatus;
  #openStatus;
  #latCoord;
  #lonCoord;
  #feedingSchedule;
  #maintenanceRecord;
  constructor(id, name, species) {
    this.id = id;
    this.name = name;
    this.species = species;
    this.#healthStatus = 'Healthy';
    this.#openStatus = 'Open';
    this.#latCoord = 44.986367; //NTC Coordinates
    this.#lonCoord = -89.6464006;
    this.#feedingSchedule = 'No schedule provided please contact Evan Vang';
    this.#maintenanceRecord = new Array(0);
  }

  get getmaintenanceRecord() {
    return this.#maintenanceRecord;
  }

  set setmaintenanceRecord(value) {
    this.#maintenanceRecord.push(value);
  }

  get getFeedingSchedule() {
    return this.#feedingSchedule;
  }

  set setFeedingSchedule(schedule) {
    this.#feedingSchedule = schedule;
  }

  get getCoordinate() {
    return `Lat: ${this.#latCoord} Lon: ${this.#lonCoord}`;
  }

  set setLonCoords(lon) {
    // If the value cant be put to number likely wrong data type passed in here to let the developer know of issue.
    if (!Number(lon)) {
      throw new Error(
        'Improper value passed in for lat coordinate. PLease use number.'
      );
    } else {
      this.#lonCoord = lon;
    }
  }

  set setLatCoords(lat) {
    // If the value cant be put to number or is one then likely wrong data type passed in here to let the developer know of issue.
    if (!Number(lat)) {
      throw new Error(
        'Improper value passed in for lat coordinate. PLease use number.'
      );
    } else {
      this.#latCoord = lat;
    }
  }

  get getOpenStatus() {
    return this.#openStatus;
  }

  set setOpenStatus(value) {
    if (typeof value !== 'boolean')
      throw new Error('Pass in a boolean value for setting open status!');
    this.#openStatus = value ? 'Open' : 'Closed';
  }

  get getHealthStatus() {
    return this.#healthStatus;
  }

  set setHealthstatus(value) {
    this.#healthStatus = value;
  }

  // https://stackoverflow.com/questions/69848044/private-fields-in-javascript-dont-show-up-in-json-stringify
  toJSON = () => {
    return {
      id: this.id,
      name: this.name,
      species: this.species,
      healthStatus: this.#healthStatus,
      openStatus: this.#openStatus,
      latCoord: this.#latCoord,
      lonCoord: this.#lonCoord,
      feedingSchedule: this.#feedingSchedule,
      maintenanceRecord: this.#maintenanceRecord
    }
  }
};