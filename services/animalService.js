const Anim = require("./animalClass");

/**
 * A service class that can work as a way to access animal data from MongoDB.
 */
class AnimalService {
  constructor(string) {
    // Just as a test so far.
    console.log(string);
    this.animals = [
      new Anim("Luna", "Tiger", "Healthy", true),
      new Anim("Milo", "Giraffe", "Under Observation", true),
      new Anim("Koda", "Elephant", "Healthy", false),
      new Anim("Nova", "Penguin", "Healthy", true),
      new Anim("Atlas", "Bear", "Critical", false),
      new Anim("Jane", "Goost", "Healthy", false),
    ];
  }

  async getAnimals() {
    return this.animals;
  }

  async updateAnimalStatus({ id, openStatus, healthStatus }) {
    return {
      success: false,
      message:
        "Animal status updates are not implemented yet. Database operations will be added later.",
      id,
      openStatus,
      healthStatus,
    };
  }

  async addAnimal({
    name,
    species,
    healthStatus = "Healthy",
    openStatus = true,
  }) {
    return {
      success: false,
      message:
        "Adding animals is not implemented yet. Database operations will be added later.",
      newAnimal: {
        name,
        species,
        healthStatus,
        openStatus,
      },
    };
  }
}

module.exports = AnimalService;
