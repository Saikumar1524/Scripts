const organizationId = "686b5c63c7c40605e628c2b6";

const checklistIds = db.checklist
  .find({ organizations: ObjectId(organizationId) }, { _id: 1 })
  .toArray()
  .map((d) => d._id);

db.checklist.updateMany(
  { _id: { $in: checklistIds }, organizations: ObjectId(organizationId) },
  { $set: { "isAllowImageUploadFromGallery.value": true } }
);

db.ppms.updateMany(
  {
    organizations: ObjectId(organizationId),
    "checklist.checkListId": { $in: checklistIds },
  },
  { $set: { "checklist.isAllowImageUploadFromGallery.value": true } }
);

db.tickets.updateMany(
  {
    organizations: ObjectId(organizationId),
    "checklist.checkListId": { $in: checklistIds },
  },
  { $set: { "checklist.isAllowImageUploadFromGallery.value": true } }
);
