const orgIds = [
    ObjectId("678f7484eb5bdb23e92f7a2c"),
    ObjectId("67ece06b1bb7267e46c0a707"),
];

db.organizations.updateMany(
  { _id: { $in: orgIds } },
  { $set: { governmentIdForVisitor: true } }
);