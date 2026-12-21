const organizations = [
    ObjectId("67ece06b1bb7267e46c0a707"), // Paragon
    ObjectId("678f7484eb5bdb23e92f7a2c"), // Fountainhead
    ObjectId("6a742815771f0c4a06aba00a"), // Asia towers
    ObjectId("678f746feb5bdb23e92f7007"), // Millennium towers
    ObjectId("6a70141976812331977dd469"), // One national park
];

db.users.updateMany(
    {
        organization: { $in: organizations },
        "residentsAppDevice.pushToken": { $exists: true, $nin: [null, ""] },
    },
    { $set: { residentAppFirstLogin: true } }
);

db.users.updateMany(
    {
        organization: { $in: organizations },
        "businessAppDevice.pushToken": { $exists: true, $nin: [null, ""] },
    },
    { $set: { businessAppFirstLogin: true } }
);
