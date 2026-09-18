// Class to represent a member registering to the NTC Zoo
class Member {
    constructor(
        name,
        email,
        membershipType,
        userphoneNumber,
        startDate,
        emergencyFirstName,
        emergencyEmail,
        emergencyPhoneNumber,
    )
    {
        this.name = name;
        this.email = email;
        this.membershipType = membershipType;
        this.userphoneNumber = userphoneNumber;
        this.startDate = startDate;
        this.emergencyFirstName = emergencyFirstName;
        this.emergencyEmail = emergencyEmail;
        this.emergencyPhoneNumber = emergencyPhoneNumber;
    };
}

module.exports = Member;