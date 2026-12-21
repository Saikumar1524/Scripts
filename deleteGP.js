const organizationId = "67ece0af08d6517d9af7c711"; //Alcova

const gatePassId = "6ae096ea4c25733e3611b110";

db.gatePass.deleteOne({
  _id: ObjectId(gatePassId),
  organization: ObjectId(organizationId),
});