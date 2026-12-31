db.surveyForms.updateOne(
  {
    _id: new ObjectId("6ab5380042e294c718e2d097"),
    organization: new ObjectId("67ece06b1bb7267e46c0a707"),
    "form.pages.0.elements.name": { $nin: ["name", "email"] },
  },
  {
    $push: {
      "form.pages.0.elements": {
        $each: [
          {
            type: "text",
            name: "name",
            title: "Name",
            isRequired: true,
          },
          {
            type: "text",
            name: "email",
            title: "Email",
            inputType: "email",
            isRequired: true,
          },
        ],
        $position: 0,
      },
    },
    $set: {
      updatedAt: new Date(),
    },
  }
);
