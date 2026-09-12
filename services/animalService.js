/**
 * A service class that can work as a way to access animal data from MongoDB.
 */
const Anim = require("./animalClass");

class AnimalService {
  constructor(string) {
    // Just as a test so far.
    console.log(string);
  }

  async getAnimals() {
    return [
      new Anim(1, "Evan", "Tiger"),
      new Anim(1, "Elija", "Giraffe"),
      new Anim(1, "Natalia", "Panther"),
      new Anim(1, "Natalia", "Panther"),
      new Anim(1, "Natalia", "Panther"),
      new Anim(1, "Natalia", "Panther"),
      new Anim(1, "Natalia", "Panther"),
      new Anim(1, "Natalia", "Panther"),
      new Anim(1, "Natalia", "Panther"),
    ];
  }
}

module.exports = AnimalService;
