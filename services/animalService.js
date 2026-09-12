const Anim = require("./animalClass");

/**
 * A service class that can work as a way to access animal data from MongoDB.
 */
class AnimalService {
  constructor(string) {
    // Just as a test so far.
    console.log(string);
  }

  async getAnimals() {
    return [
      new Anim("Evan", "Tiger", "Healthy"),
      new Anim("Evan", "Tiger", "Healthy"),
      new Anim("Evan", "Tiger", "Healthy"),
      new Anim("Evan", "Tiger", "Healthy"),
      new Anim("Evan", "Tiger", "Healthy"),
      new Anim("Evan", "Tiger", "Healthy"),
      new Anim("Evan", "Tiger", "Healthy"),
      new Anim("Evan", "Tiger", "Healthy"),
      new Anim("Evan", "Tiger", "Healthy"),
    ];
  }
}

module.exports = AnimalService;
