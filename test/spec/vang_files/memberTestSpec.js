const member = require("../../../services/memberClass");

describe('Member class', () => {
  let testMember;

  beforeEach(() => {
    testMember = new member('John Doe', 'johndoe@example.com', 'Individual', '2022-01-01', 'Jane Doe', 'janedoe@example.com', '123-456-7890');
  });

  it('should have the name John Doe', () => {
    expect(testMember.name).toBe('John Doe');
  });

  it('should have the email johndoe@example.com', () => {
    expect(testMember.email).toBe('johndoe@example.com');
  });

  it('should have the membershipType Individual', () => {
    expect(testMember.membershipType).toBe('Individual');
  });

  it('should have the startDate 2022-01-01', () => {
    expect(testMember.startDate).toBe('2022-01-01');
  });

  it('should have the emergencyFirstName Jane Doe', () => {
    expect(testMember.emergencyFirstName).toBe('Jane Doe');
  });

  it('should have the emergencyEmail janedoe@example.com', () => {
    expect(testMember.emergencyEmail).toBe('janedoe@example.com');
  });

  it('should have the emergencyPhoneNumber 123-456-7890', () => {
    expect(testMember.emergencyPhoneNumber).toBe('123-456-7890');
  });
});