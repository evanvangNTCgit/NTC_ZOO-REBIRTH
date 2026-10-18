const contact = require("../../../services/contactClass");

describe('Contact class', () => {
  let testContact;

  beforeEach(() => {
    testContact = new contact('John Doe', 'johndoe@example.com', '123-456-7890', 'Hello, this is a test message.');
  });

  it('should have the name John Doe', () => {
    expect(testContact.name).toBe('John Doe');
  });

  it('should have the email johndoe@example.com', () => {
    expect(testContact.email).toBe('johndoe@example.com');
  });

  it('should have the phone 123-456-7890', () => {
    expect(testContact.phone).toBe('123-456-7890');
  });

  it('should have the message Hello, this is a test message.', () => {
    expect(testContact.message).toBe('Hello, this is a test message.');
  });
});