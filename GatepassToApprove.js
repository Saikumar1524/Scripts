const organizationId = "66ec1afc4250b07de55d9607"; //Phoenix - Mall of the Millennium

const gatePassesIds = [
  ObjectId("69a90f4b3363cf2608aa7212"),
  ObjectId("697cd4c25966601452e3b8ce"),
];

db.gatePass.updateMany(
  {
    _id: { $in: gatePassesIds },
    organization: ObjectId(organizationId),
  },
  {
    $set: { approvalStatus: "approved" },
  }
);