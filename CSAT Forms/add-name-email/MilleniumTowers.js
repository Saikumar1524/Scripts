db.surveyForms.updateOne(
  {
    _id: new ObjectId("6ab538ac42e294c718e2d09a"),
    organization: new ObjectId("678f746feb5bdb23e92f7007"),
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
