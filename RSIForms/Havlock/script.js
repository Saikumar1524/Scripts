db.surveyForms.insertOne({
  form: {
    title: "TENANT SATISFACTION SURVEY - JAN'2026",
    description:
      "We value your feedback. Please rate each item and share any comments.",
    logo: "https://ddn8h90hpzsuv.cloudfront.net/upload%2FHavlock%20City%20Mall%2Fef9782fa-be82-4978-9b61-d30e8c53f710_Hcmlogo.png",
    logoWidth: "200px",
    completedHtml: "<h3>Thank you for your feedback</h3>",
    pages: [
      {
        name: "TENANT SATISFACTION SURVEY - JAN'2026",
        elements: [
          {
            type: "text",
            name: "organizationName",
            title: "Name of the Organization",
            isRequired: true,
          },
          {
            type: "text",
            name: "levelNumber",
            title: "Level Number",
            isRequired: true,
          },
          {
            type: "multipletext",
            name: "numberOfEmployees",
            title: "Number of Employees (Mireka Tower)",
            isRequired: true,
            items: [
              {
                name: "female",
                title: "Female",
                inputType: "number",
              },
              {
                name: "male",
                title: "Male",
                inputType: "number",
              },
            ],
          },
          {
            type: "text",
            name: "contactName",
            title: "Name of Contact",
            isRequired: true,
          },
          {
            type: "text",
            name: "designation",
            title: "Designation",
            isRequired: true,
          },
          {
            type: "text",
            name: "phoneAndEmail",
            title: "Phone No and E-mail address",
            isRequired: true,
          },

          {
            type: "matrix",
            name: "payments",
            title: "Payments",
            isRequired: true,
            columns: [
              { value: "outstanding", text: "Outstanding" },
              { value: "aboveStandard", text: "Above – Standard" },
              { value: "average", text: "Average" },
              { value: "unacceptable", text: "Unacceptable" },
              { value: "notApplicable", text: "Not Applicable" },
            ],
            rows: [
              {
                value: "timelyInvoices",
                text: "a. Timely delivery of invoices",
              },
              { value: "easeOfPayments", text: "b. Ease of making payments" },
              {
                value: "timelyResponse",
                text: "c. Timely response to tenant queries",
              },
              { value: "levelOfSupport", text: "d. Level of support provided" },
            ],
          },
          {
            type: "comment",
            name: "paymentsComments",
            title: "Any comments regarding Payments",
          },

          {
            type: "matrix",
            name: "appearanceAndCondition",
            title: "Appearance and Condition",
            isRequired: true,
            columns: [
              { value: "outstanding", text: "Outstanding" },
              { value: "aboveStandard", text: "Above – Standard" },
              { value: "average", text: "Average" },
              { value: "unacceptable", text: "Unacceptable" },
              { value: "notApplicable", text: "Not Applicable" },
            ],
            rows: [
              {
                value: "floorWashroomCleanliness",
                text: "a. Cleanliness of the washrooms of your floor",
              },
              {
                value: "corridorMaintenance",
                text: "b. Maintenance and cleanliness of corridors, lift lobby and pantry on your floor",
              },
              {
                value: "washroomSupplies",
                text: "c. Quantity and quality of washrooms supplies (toilet paper, liquid soap etc.)",
              },
              {
                value: "carparkWashroomCleanliness",
                text: "d. Cleanliness of washrooms in the car parks and level 1",
              },
              {
                value: "overallStandard",
                text: "e. Overall standard of Mireka Tower (entrance lobbies, car parks, common areas etc.)",
              },
            ],
          },
          {
            type: "comment",
            name: "appearanceAndConditionComments",
            title: "Any comments regarding Appearance and Condition",
          },

          {
            type: "matrix",
            name: "facilitiesAtMirekaTower",
            title: "Facilities at Mireka Tower",
            isRequired: true,
            columns: [
              { value: "outstanding", text: "Outstanding" },
              { value: "aboveStandard", text: "Above – Standard" },
              { value: "average", text: "Average" },
              { value: "unacceptable", text: "Unacceptable" },
              { value: "notApplicable", text: "Not Applicable" },
            ],
            rows: [
              {
                value: "waitingTimeForPassengerLifts",
                text: "a. Waiting time for passenger lifts",
              },
              {
                value: "waitingTimeForServiceLifts",
                text: "b. Waiting time for Service lifts",
              },
              {
                value: "levelOfAirConditioning",
                text: "c. Level of air conditioning",
              },
              {
                value: "communicationFacilities",
                text: "d. Voice and data communication facilities",
              },
              { value: "basementCarPark", text: "e. Basement Car Park" },
              { value: "carParkCleanliness", text: "f. Car park cleanliness" },
              {
                value: "assistanceReceivedInTheCarPark",
                text: "g. Assistance received in the car park",
              },
            ],
          },
          {
            type: "comment",
            name: "facilitiesAtMirekaTowerComments",
            title: "Any comments regarding Appearance and Condition",
          },

          {
            type: "matrix",
            name: "customerRelationshipManagement",
            title: "Customer Relationship Management",
            isRequired: true,
            columns: [
              { value: "outstanding", text: "Outstanding" },
              { value: "aboveStandard", text: "Above – Standard" },
              { value: "average", text: "Average" },
              { value: "unacceptable", text: "Unacceptable" },
              { value: "notApplicable", text: "Not Applicable" },
            ],
            rows: [
              {
                value: "easeOfContactingWhenAssistanceIsRequired",
                text: "a. Ease of contacting when assistance is required",
              },
              {
                value: "levelOfSupportProvided",
                text: "b. Level of support provided",
              },
              {
                value: "expeditiouslySolvingProblems",
                text: "c. Expeditiously solving problems",
              },
              {
                value: "courteousnessOfStaff",
                text: "d. Courteousness of staff",
              },
            ],
          },
          {
            type: "comment",
            name: "customerRelationshipManagementComments",
            title: "Any comments regarding Customer Relationship Management",
          },

          {
            type: "matrix",
            name: "security",
            title: "Security",
            isRequired: true,
            columns: [
              { value: "outstanding", text: "Outstanding" },
              { value: "aboveStandard", text: "Above – Standard" },
              { value: "average", text: "Average" },
              { value: "unacceptable", text: "Unacceptable" },
              { value: "notApplicable", text: "Not Applicable" },
            ],
            rows: [
              {
                value: "levelOfSecurityProvided",
                text: "a. Level of security provided",
              },
              {
                value: "helpfulnessAndProfessionalism",
                text: "b. Helpfulness and professionalism",
              },
              {
                value: "courteousnessOfSecurityTeam",
                text: "c. Courteousness of security team",
              },
              {
                value: "expeditiouslySolvingProblems",
                text: "d. Expeditiously solving problems",
              },
            ],
          },
          {
            type: "comment",
            name: "securityComments",
            title: "Any comments regarding Security",
          },

          {
            type: "matrix",
            name: "mirekaTowerHelpDesk",
            title: "Mireka Tower Help Desk",
            isRequired: true,
            columns: [
              { value: "outstanding", text: "Outstanding" },
              { value: "aboveStandard", text: "Above – Standard" },
              { value: "average", text: "Average" },
              { value: "unacceptable", text: "Unacceptable" },
              { value: "notApplicable", text: "Not Applicable" },
            ],
            rows: [
              { value: "responseTime", text: "a. Response time" },
              {
                value: "efficiencyOfTheServiceProvided",
                text: "b. Efficiency of the service provided",
              },
              {
                value: "overallHelpfulnessAndProfessionalism",
                text: "c. Overall Helpfulness and professionalism",
              },
            ],
          },
          {
            type: "comment",
            name: "mirekaTowerHelpDeskComments",
            title: "Any comments regarding Mireka Tower Help Desk",
          },

          {
            type: "matrix",
            name: "facilitiesManagement",
            title: "Facilities Management",
            isRequired: true,
            columns: [
              { value: "outstanding", text: "Outstanding" },
              { value: "aboveStandard", text: "Above – Standard" },
              { value: "average", text: "Average" },
              { value: "unacceptable", text: "Unacceptable" },
              { value: "notApplicable", text: "Not Applicable" },
            ],
            rows: [
              {
                value: "coordinationAndOverallQualityOfTheFitOutExperience",
                text: "a. Co-ordination and overall quality of the fit-out experience",
              },
              {
                value: "overallQualityOfProcessingSeasonCarPasses",
                text: "b. Overall quality of processing season car passes",
              },
            ],
          },
          {
            type: "comment",
            name: "facilitiesManagementComments",
            title: "Any comments regarding Facilities Management",
          },

          {
            type: "radiogroup",
            name: "recommendMirekaTower",
            title: "How likely are you to recommend Mireka Tower?",
            isRequired: true,
            choices: [
              { value: "highlyLikely", text: "Highly likely" },
              { value: "likely", text: "Likely" },
              { value: "unlikely", text: "Unlikely" },
              { value: "highlyUnlikely", text: "Highly unlikely" },
            ],
          },
        ],
      },
    ],
  },
  organization: new ObjectId("68fc3c708faa0c60296989c5"),
  createdBy: new ObjectId("69144bddd12e4b1b1130d3f9"),
  uid: "1",
  createdAt: new Date(),
  updatedAt: new Date(),
});

db.surveyForms.updateOne(
  { _id: ObjectId("6a2aafbc7ec82873eb26b198"), organization: ObjectId("68fc3c708faa0c60296989c5") },
  {
    $set: {
      "form.title": "RSI FORM MIREKA TOWER"
    }
  }
);
