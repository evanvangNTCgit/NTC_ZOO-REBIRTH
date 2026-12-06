// https://stackoverflow.com/questions/32657516/how-to-properly-export-an-es6-class-in-node-4
// Animal class to use...
class Animal {
  constructor(
    id,
    name,
    species,
    healthStatus = "Healthy",
    openStatus = true,
    latCoord = 44.986367,
    lonCoord = -89.6464006,
    maintenanceRecord = new Array(0),
  ) {
    this._id = id;
    this.name = name;
    this.species = species;
    this.healthStatus = healthStatus;
    this.openStatus = openStatus;
    this.latCoord = latCoord;
    this.lonCoord = lonCoord;
    this.maintenanceRecord = maintenanceRecord;
  };

  getOpenStatus() {
    if (this.openStatus === true) {
      return "Open";
    } else return "Closed";
  };
}

module.exports = Animal;
