db.surveyForms.updateOne(
  {
    _id: new ObjectId("6ab5382142e294c718e2d098"),
    organization: new ObjectId("6a742815771f0c4a06aba00a"),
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
