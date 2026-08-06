
db.surveyForms.insertOne({
    form: {
      title: "RSI Form for JWD for the Jio World Drive Mall",
      description: "We value your feedback! To help us improve our services and better meet your needs, we are conducting a brief survey. Your responses will provide valuable insights and will be kept confidential.",
      logo: "https://ddn8h90hpzsuv.cloudfront.net/upload%2FThe%20Jio%20World%20Drive%20Mall%2F16f7fc23-43a4-433d-8636-d911204b9947_Screenshot%202026-06-15%20at%208.06.28%E2%80%AFAM.png",
      logoWidth: "200px",
      completedHtml: "<h3>Thank you for your feedback</h3>",
      pages: [
        {
          name: "RSI Form for JWD for the Jio World Drive Mall",
          elements: [
            { type: "rating", name: "parking", title: "Parking", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "housekeeping", title: "Housekeeping", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "airConditioning", title: "Air Conditioning", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "electrical", title: "Electrical", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "plumbing", title: "Plumbing", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "leakages", title: "Leakages", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "pestControl", title: "Pest Control", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "security", title: "Security", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "eventsAndPromotions", title: "Advt. and events & Promotions", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "mallMusic", title: "Mall Music", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "supportToIncreaseSales", title: "Support to increase your sales", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "liftAndEscalators", title: "Lift & Escalators", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "customerWashrooms", title: "Customer Washroom's", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "staffWashrooms", title: "Staff Washroom's", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "ingressAndEgress", title: "Ingress & Egress", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "conciergeDesk", title: "Concierge Desk", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "socialWebsitesMarketing", title: "Social Website Marketing", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "cafeteria", title: "Cafeteria", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "mallStaffInteraction", title: "Mall Staff interaction", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "rating", name: "ambience", title: "Ambience", rateType: "smileys", scaleColorMode: "colored", displayMode: "buttons", isRequired: true },
            { type: "comment", name: "staffWashroomStandardsReason", title: "Has any help apart from the above mentioned jobs provided by the mall management? \n Request you to please mention", isRequired: false },

          ]
        }
      ]
    },
    organization: new ObjectId("67ece0561bb7267e46c0a4ef"), 
    createdBy: new ObjectId("67ece0561bb7267e46c0a4f8"), 
    uid: "1", 
    createdAt: new Date(),
    updatedAt: new Date()
  })
  