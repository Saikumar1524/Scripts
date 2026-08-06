SHEET_LINK: "https://docs.google.com/spreadsheets/d/15yuDFK1mwzagFuSKhzSj4pITW_8O9KgZ0QmePY90iTI/edit?gid=0#gid=0"

db.surveyForms.insertOne({
    form: {
      title: "Phoenix Marketcity Palladium, Chennai Feedback",
      description: "We value your feedback! To help us improve our services and better meet your needs, we are conducting a brief survey. Your responses will provide valuable insights and will be kept confidential.",
      logo: "https://ddn8h90hpzsuv.cloudfront.net/upload%2FPhoenix%20Marketcity%20Palladium%2C%20Chennai%2Fe92c8c43-791f-45c5-b277-be6223034d80_WhatsApp%20Image%202026-05-29%20at%2007.09.11.jpeg",
      logoWidth: "200px",
      logoHeight: "",
      completedHtml: `<img src="https://i.ibb.co/Ny1m5Sf/green-tick.png" alt="done" />
  <h3>We appreciate your response</h3>
  <p>We will review your response to improve your experience further</p>`,
      pages: [
        {
          name: "Phoenix Marketcity Palladium, Chennai Feedback",
          elements: [
            { type: "dropdown", name: "mall", title: "Mall", choices: ["PMCC", "Palladium"], isRequired: true },
            { type: "dropdown", name: "floor", title: "Floor", choices: ["LGF", "UGF", "First", "Second", "Third Floor"], isRequired: true },
            { type: "text", name: "storeName", title: "Store Name", isRequired: true },
            { type: "text", name: "storeMailId", title: "Store Mail ID", isRequired: true, inputType: "email" },
            { type: "text", name: "storeManagerName", title: "Store Manager Name", isRequired: true },
            { type: "text", name: "contactNumber", title: "Contact Number", isRequired: true, inputType: "tel" },
            { type: "rating", name: "staffEntryAmbiance", title: "Staff Entry / Ambiance", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "staffEntryAmbianceReason", title: "Staff Entry / Ambiance - Reason", isRequired: false },
            { type: "rating", name: "parkingExperience", title: "Parking Experience", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "parkingExperienceReason", title: "Parking Experience - Reason", isRequired: false },
            { type: "rating", name: "airConditioning", title: "Air Conditioning", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "airConditioningReason", title: "Air Conditioning - Reason", isRequired: false },
            { type: "rating", name: "mallMusicAndDecor", title: "Mall Music and Decor", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "mallMusicAndDecorReason", title: "Mall Music and Decor - Reason", isRequired: false },
            { type: "rating", name: "supportFromOperationsTeam", title: "Support From Operations Team", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "supportFromOperationsTeamReason", title: "Support From Operations Team - Reason", isRequired: false },
            { type: "rating", name: "electricalSupport", title: "Electrical Support", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "electricalSupportReason", title: "Electrical Support - Reason", isRequired: false },
            { type: "rating", name: "plumbingSupport", title: "Plumbing Support", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "plumbingSupportReason", title: "Plumbing Support - Reason", isRequired: false },
            { type: "rating", name: "securitySupport", title: "Security Support", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "securitySupportReason", title: "Security Support - Reason", isRequired: false },
            { type: "rating", name: "softServicesSupport", title: "Soft Services Support", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "softServicesSupportReason", title: "Soft Services Support - Reason", isRequired: false },
            { type: "rating", name: "helpDeskSupport", title: "Help Desk Support", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "helpDeskSupportReason", title: "Help Desk Support - Reason", isRequired: false },
            { type: "rating", name: "supportToIncreaseSales", title: "Support to Increase Sales", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "supportToIncreaseSalesReason", title: "Support to Increase Sales - Reason", isRequired: false },
            { type: "rating", name: "serviceLiftMaterialMovement", title: "Service Lift & Material Movement", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "serviceLiftMaterialMovementReason", title: "Service Lift & Material Movement - Reason", isRequired: false },
            { type: "rating", name: "staffWashroomStandards", title: "Staff Washroom Standards", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "staffWashroomStandardsReason", title: "Staff Washroom Standards - Reason", isRequired: false },
            { type: "rating", name: "complaintTurnAroundTime", title: "Complaint Turn Around Time", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "complaintTurnAroundTimeReason", title: "Complaint Turn Around Time - Reason", isRequired: false },
            { type: "rating", name: "socialMediaWebsiteMarketing", title: "Social Media & Website Marketing", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "socialMediaWebsiteMarketingReason", title: "Social Media & Website Marketing - Reason", isRequired: false },
            { type: "rating", name: "brandLaunchSpecialSalesSupport", title: "Brand Launch / Special Sales Support", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "brandLaunchSpecialSalesSupportReason", title: "Brand Launch / Special Sales Support - Reason", isRequired: false }
          ]
        }
      ]
    },
    organization: new ObjectId("67ece0531bb7267e46c0a378"), 
    createdBy: new ObjectId("680f34e4e12c4f6280db33f2"), 
    uid: "1", 
    createdAt: new Date(),
    updatedAt: new Date()
  })
  