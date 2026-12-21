// Figment org


const orgIds = [
  ObjectId("678f746feb5bdb23e92f7007"), 
];

db.tickets.updateMany(
    { __v: null, organizations: { $in: orgIds } },
    [{ $set: { __v: 0 } }]
  );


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