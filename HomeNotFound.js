const organizationId = "686b5c63c7c40605e628c2b6";

const ppmIds = db.ppms
  .find(
    {
      home: { $exists: false },
      organizations: ObjectId(organizationId),
    },
    { _id: 1 }
  )
  .toArray()
  .map((d) => d._id);

const ticketIds = db.tickets
  .find(
    { ppm: { $in: ppmIds }, organizations: ObjectId(organizationId) },
    { _id: 1 }
  )
  .toArray()
  .map((d) => d._id);

db.ppms.updateMany(
  { _id: { $in: ppmIds }, organizations: ObjectId(organizationId) },
  [{ $set: { home: "$ppmBelongsToRefId" } }]
);

db.tickets.updateMany(
  { _id: { $in: ticketIds }, organizations: ObjectId(organizationId) },
  [{ $set: { home: "$ticketBelongsToRefId" } }]
);