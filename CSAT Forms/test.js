db.surveyForms.updateOne(
    {
      _id: new ObjectId("66c4a481fe681d7db489da8e"),
      organization: new ObjectId("678f7484eb5bdb23e92f7a2c"),
    },
    {
      $set: {
        form: {
          title: "CSAT FORM FOR FOUNTAINHEAD TOWER ",
          description: "We value your feedback. Please rate each item and share any comments.",
          logo: "https://ddn8h90hpzsuv.cloudfront.net/upload%2FPhoenix%20Fountain%20Head%2F7b9619a7-55de-4308-9c38-251ca5776ec1_Fountainhead_vertical_on%20white.jpg",
          logoWidth: "200px",
          completedHtml: "<h3>Thank you for your feedback</h3>",
          showQuestionNumbers: true,
          pages: [
            {
              name: "CSAT FORM FOR FOUNTAINHEAD TOWER",
              elements: [
                {
                  type: "panel",
                  name: "sectionAOverallExperience",
                  title: "Section A: Overall Experience",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "overallExperienceAtFountainheadTowers",
                      title: "How would you rate your overall experience at Fountainhead Towers?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionBAccessFacilitiesParking",
                  title: "Section B: Access, Facilities & Parking",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "easeOfAccessMovementAndConvenience",
                      title: "How would you rate the ease of access, movement, and convenience within the premises, including entry gates, lobbies, and service areas?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                    {
                      type: "rating",
                      name: "availabilityAndManagementOfParkingFacilities",
                      title: "How would you rate the availability, management, and convenience of parking facilities?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionCSecuritySafety",
                  title: "Section C: Security & Safety",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "clarityAndAdequacyOfEmergencyPreparednessAndSafetyMeasures",
                      title: "How would you rate the clarity and adequacy of emergency preparedness and safety measures?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                    {
                      type: "rating",
                      name: "overallPlanningAndExecutionOfMockDrill",
                      title: "How would you rate the overall planning and execution of the Mock Drill?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionDBuildingOperationsAmenities",
                  title: "Section D: Building Operations & Amenities",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "overallCleanlinessAndAppearanceOfBuilding",
                      title: "How would you rate the overall cleanliness of common areas, landscaping and elevators?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionECommunicationCoordination",
                  title: "Section E: Communication & Coordination",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "overallCommunicationAndCoordinationProvidedByBuildingManagement",
                      title: "How would you rate the overall communication and coordination provided by the Building Management?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                    {
                      type: "rating",
                      name: "effectivenessOfInformationSharingAndCoordinationWithBuildingManagement",
                      title: "How effectively does the team keep you informed about building updates, notices, maintenance activities, and other important communications?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionFFinanceAccountsSupport",
                  title: "Section F: Finance & Accounts Support",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "responsivenessOfFinanceAccountsTeamToYourQueries",
                      title: "How would you rate the responsiveness of the Finance & Accounts team to your queries?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                    {
                      type: "rating",
                      name: "clarityAndAccuracyOfFinancialCommunication",
                      title: "How satisfied are you with the clarity and accuracy of financial communication, including invoices, CAM charges, rent, and other applicable charges?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionGEngineeringMaintenanceSupport",
                  title: "Section G: Engineering & Maintenance Support",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "ratingOfUpkeepAndMaintenanceOfThePremises",
                      title: "How would you rate the upkeep and maintenance of the premises?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionHTenantEngagement",
                  title: "Section H: Tenant Engagement",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "ratingOfOverallClientEngagementInitiativesOrganisedByBuildingManagementCRMTeam",
                      title: "How would you rate the overall client engagement initiatives organised by the Building Management/CRM team?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                    {
                      type: "comment",
                      name: "commentsOrSuggestionsRegardingTenantEngagement",
                      title: "What tenant engagement activities would you like to see more often?",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionIFmDigitalisation",
                  title: "Section I: FM Digitalisation",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "ratingOfRecentInitiativeForDigitalisationOfOperations",
                      title: "How would you rate the recent initiative for digitalisation of Operations?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionKStrategicFeedback",
                  title: "Section J: Overall Recommendation & Suggestions",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "overallLikelihoodToRecommendFountainheadTowersToAnotherOrganization",
                      title: "Based on your experience, how likely are you to recommend Fountainhead Towers to another organization?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                    {
                      type: "comment",
                      name: "additionalCommentsOrSuggestionsToHelpUsImproveYourExperience",
                      title: "Additional comments or suggestions to help us improve your experience",
                      isRequired: true,
                    },
                  ],
                },
              ],
            },
          ],
        },
        updatedAt: new Date(),
      },
    }
  );



  db.surveyForms.updateOne(
    {
      _id: new ObjectId("66c77b0b1647b40712eaf2ce"),
      organization: new ObjectId("5943d4efa3d24b443f4008a2"),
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
  

  db.surveyForms.updateOne(
    {
      _id: new ObjectId("66c77b0b1647b40712eaf2ce"),
      organization: new ObjectId("5943d4efa3d24b443f4008a2"),
    },
    {
      $set: {
        form: {
          title: "CSAT FORM FOR FOUNTAINHEAD TOWER ",
          description: "We value your feedback. Please rate each item and share any comments.",
          logo: "https://ddn8h90hpzsuv.cloudfront.net/upload%2FPhoenix%20Fountain%20Head%2F7b9619a7-55de-4308-9c38-251ca5776ec1_Fountainhead_vertical_on%20white.jpg",
          logoWidth: "200px",
          completedHtml: "<h3>Thank you for your feedback</h3>",
          showQuestionNumbers: true,
          pages: [
            {
              name: "CSAT FORM FOR FOUNTAINHEAD TOWER",
              elements: [
                {
                  type: "panel",
                  name: "sectionAOverallExperience",
                  title: "Section A: Overall Experience",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "overallExperienceAtFountainheadTowers",
                      title: "How would you rate your overall experience at Fountainhead Towers?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionBAccessFacilitiesParking",
                  title: "Section B: Access, Facilities & Parking",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "easeOfAccessMovementAndConvenience",
                      title: "How would you rate the ease of access, movement, and convenience within the premises, including entry gates, lobbies, and service areas?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                    {
                      type: "rating",
                      name: "availabilityAndManagementOfParkingFacilities",
                      title: "How would you rate the availability, management, and convenience of parking facilities?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionCSecuritySafety",
                  title: "Section C: Security & Safety",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "clarityAndAdequacyOfEmergencyPreparednessAndSafetyMeasures",
                      title: "How would you rate the clarity and adequacy of emergency preparedness and safety measures?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                    {
                      type: "rating",
                      name: "overallPlanningAndExecutionOfMockDrill",
                      title: "How would you rate the overall planning and execution of the Mock Drill?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionDBuildingOperationsAmenities",
                  title: "Section D: Building Operations & Amenities",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "overallCleanlinessAndAppearanceOfBuilding",
                      title: "How would you rate the overall cleanliness of common areas, landscaping and elevators?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionECommunicationCoordination",
                  title: "Section E: Communication & Coordination",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "overallCommunicationAndCoordinationProvidedByBuildingManagement",
                      title: "How would you rate the overall communication and coordination provided by the Building Management?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                    {
                      type: "rating",
                      name: "effectivenessOfInformationSharingAndCoordinationWithBuildingManagement",
                      title: "How effectively does the team keep you informed about building updates, notices, maintenance activities, and other important communications?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionFFinanceAccountsSupport",
                  title: "Section F: Finance & Accounts Support",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "responsivenessOfFinanceAccountsTeamToYourQueries",
                      title: "How would you rate the responsiveness of the Finance & Accounts team to your queries?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                    {
                      type: "rating",
                      name: "clarityAndAccuracyOfFinancialCommunication",
                      title: "How satisfied are you with the clarity and accuracy of financial communication, including invoices, CAM charges, rent, and other applicable charges?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionGEngineeringMaintenanceSupport",
                  title: "Section G: Engineering & Maintenance Support",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "ratingOfUpkeepAndMaintenanceOfThePremises",
                      title: "How would you rate the upkeep and maintenance of the premises?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionHTenantEngagement",
                  title: "Section H: Tenant Engagement",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "ratingOfOverallClientEngagementInitiativesOrganisedByBuildingManagementCRMTeam",
                      title: "How would you rate the overall client engagement initiatives organised by the Building Management/CRM team?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                    {
                      type: "comment",
                      name: "commentsOrSuggestionsRegardingTenantEngagement",
                      title: "What tenant engagement activities would you like to see more often?",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionIFmDigitalisation",
                  title: "Section I: FM Digitalisation",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "ratingOfRecentInitiativeForDigitalisationOfOperations",
                      title: "How would you rate the recent initiative for digitalisation of Operations?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                  ],
                },
                {
                  type: "panel",
                  name: "sectionKStrategicFeedback",
                  title: "Section J: Overall Recommendation & Suggestions",
                  showQuestionNumbers: "onpanel",
                  elements: [
                    {
                      type: "rating",
                      name: "overallLikelihoodToRecommendFountainheadTowersToAnotherOrganization",
                      title: "Based on your experience, how likely are you to recommend Fountainhead Towers to another organization?",
                      rateType: "smileys",
                      scaleColorMode: "colored",
                      displayMode: "buttons",
                      isRequired: true,
                    },
                    {
                      type: "comment",
                      name: "additionalCommentsOrSuggestionsToHelpUsImproveYourExperience",
                      title: "Additional comments or suggestions to help us improve your experience",
                      isRequired: true,
                    },
                  ],
                },
              ],
            },
          ],
        },
        updatedAt: new Date(),
      },
    }
  );



  db.surveyForms.updateOne(
    {
      _id: new ObjectId("66c77b0b1647b40712eaf2ce"),
      organization: new ObjectId("5943d4efa3d24b443f4008a2"),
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
  