const uids =[
    "5338",
    "5337",
    "5336",
    "5335",
    "5334",
    "5333",
    "5332",
    "5331",
    "5330",
    "5329",
    "5328",
    "5327",
    "5326",
    "5325",
    "5324",
    "5323",
    "5322",
    "5321",
    "5320",
    "5319",
    "5318",
    "5317",
    "5316",
    "5315",
    "5314",
    "5313",
    "5312",
    "5311",
    "5310",
    "5309",
    "5308",
    "5307",
    "5306",
    "5305",
    "5304",
    "5303",
    "5302",
    "5301",
    "5300",
    "5299",
    "5298",
    "5297",
    "5296",
    "5295",
    "5294",
    "5293",
    "5292",
    "5291",
    "5290",
    "5289",
    "5288",
    "5287",
]

const organizationId = "67ecde8684af087fbda02093"; // Mall of Asia

const userId = "67efe5dbd2da7b49d665f7f7"; //Srnivas H

const ppmIds = db.ppms
  .find({ uid: { $in: uids }, organizations: ObjectId(organizationId) }, { _id: 1 })
  .toArray()
  .map(d => d._id);

const ticketIds = db.tickets
  .find({ ppm: { $in: ppmIds }, organizations: ObjectId(organizationId) }, { _id: 1 })
  .toArray()
  .map(d => d._id);

db.tickets.updateMany(
  { _id: { $in: ticketIds }, organizations: ObjectId(organizationId) },
  {
    $pull: {
      contactPoints: ObjectId(userId)
    }
  }
);

db.ppms.updateMany(
  { _id: { $in: ppmIds }, organizations: ObjectId(organizationId) },
  {
    $pull: {
      contactPoints: ObjectId(userId)
    }
  }
);
