const animal = require("../../../services/animalClass");

describe('Animals name is properly set to Evan', () => {
  let testAnimal;

  beforeEach(() => {
    testAnimal = new animal('Evan', 'Tiger');
  });

  it('should have the name Evan', () => {
    expect(testAnimal.name).toBe('Evan');
  });

  it('should have the species Tiger', () => {
    expect(testAnimal.species).toBe('Tiger');
  });

  it('should have the default health status Healthy', () => {
    expect(testAnimal.healthStatus).toBe('Healthy');
  });

  it('should have the default open status true', () => {
    expect(testAnimal.openStatus).toBe(true);
  });

  it('should have the default lat coord 44.986367', () => {
    expect(testAnimal.latCoord).toBe(44.986367);
  });

  it('should have the default lon coord -89.6464006', () => {
    expect(testAnimal.lonCoord).toBe(-89.6464006);
  });

  it('should have the default maintenance record an empty array', () => {
    expect(testAnimal.maintenanceRecord.length).toBe(0);
  });

  it('should have the getOpenStatus method return Open', () => {
    expect(testAnimal.getOpenStatus()).toBe('Open');
  });
});