
const orgIds = [
  ObjectId("67ece06b1bb7267e46c0a707"), //PARAGON - AGH
  ObjectId("66ec1afc4250b07de55d9607"), //Mall of Millennium 
  ObjectId("678f7484eb5bdb23e92f7a2c"), //Fountain Head Towers 
  ObjectId("660a86636bd5a4556cab3f3f") //Phoenix Avenue of Stars
];

const filter = {
  organizations: { $in: orgIds },
  $or: [
    { "escalation.level1.unit": "minute" },
    { "escalation.level2.unit": "minute" },
    { "escalation.level3.unit": "minute" },
    { "escalationInProgress.level1.unit": "minute" },
    { "escalationInProgress.level2.unit": "minute" },
    { "escalationInProgress.level3.unit": "minute" }
  ]
};

const update = {
  $unset: {
    "escalation.level1": "",
    "escalation.level2": "",
    "escalation.level3": "",
    "escalationInProgress.level1": "",
    "escalationInProgress.level2": "",
    "escalationInProgress.level3": ""
  }
};

// Update tickets
db.tickets.updateMany(filter, update);

// Update PPMS
db.ppms.updateMany(filter, update);