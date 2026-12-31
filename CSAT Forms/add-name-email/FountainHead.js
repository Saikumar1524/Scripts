db.surveyForms.updateOne(
  {
    _id: new ObjectId("6ab537a242e294c718e2d094"),
    organization: new ObjectId("678f7484eb5bdb23e92f7a2c"),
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
