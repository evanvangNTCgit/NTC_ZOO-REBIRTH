const animal = require("../../../services/animalClass");

describe('Animals name is properly set to Evan', () => {
  let testAnimal;

  beforeEach(() => {
    testAnimal = new animal('Evan', 'Tiger'); 
  });

  it('should have the name Evan', () => {
    expect(testAnimal.name).toBe('Evan');
  });
});   