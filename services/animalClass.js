// https://stackoverflow.com/questions/32657516/how-to-properly-export-an-es6-class-in-node-4
// Animal class to use...
class Animal {
  constructor(
    name,
    species,
    healthStatus = "Healthy",
    openStatus = true,
    latCoord = 44.986367,
    lonCoord = -89.6464006,
    maintenanceRecord = new Array(0),
  ) {
    this.name = name;
    this.species = species;
    this.healthStatus = healthStatus;
    this.openStatus = openStatus;
    this.latCoord = latCoord;
    this.lonCoord = lonCoord;
    this.maintenanceRecord = maintenanceRecord;

    // this.#healthStatus = 'Healthy';
    // this.#openStatus = 'Open';
    // this.#latCoord = 44.986367; //NTC Coordinates
    // this.#lonCoord = -89.6464006;
    // this.#feedingSchedule = 'No schedule provided please contact Evan Vang';
    // this.#maintenanceRecord = new Array(0);
  };

  getOpenStatus() {
    if (this.openStatus === true) {
      return "Open";
    } else return "Closed";
  };

  addMaintenanceRecord(data) {
    this.maintenanceRecord.push(data);
  };
}

module.exports = Animal;
