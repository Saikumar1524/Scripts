db.surveyForms.updateOne(
  {
    _id: new ObjectId("6ab5380042e294c718e2d097"),
    organization: new ObjectId("67ece06b1bb7267e46c0a707"),
  },

  {
    $set: {
      form: {
        title: "CSAT FORM FOR ART GUILD HOUSE",
        description: "We value your feedback. Please rate each item and share any comments.",
        logo: "https://ddn8h90hpzsuv.cloudfront.net/upload%2FPhoenix%20Commercials%20-%20Kurla%2Fb86adc89-92ad-4feb-bba5-e5a0acd1b6e2_ChatGPT%20Image%20Jul%2028%2C%202026%2C%2007_28_58%20PM.png",
        logoWidth: "200px",
        completedHtml: "<h3>Thank you for your feedback</h3>",
        showQuestionNumbers: true,
        pages: [
          {
            name: "CSAT FORM FOR ART GUILD HOUSE",
            elements: [
              {
                type: "panel",
                name: "sectionAOverallExperience",
                title: "Section A: Overall Experience",
                showQuestionNumbers: "onpanel",
                elements: [
                  {
                    type: "rating",
                    name: "overallExperienceAtTheArtGuildHouse",
                    title: "How would you rate your overall experience at The Art Guild House?",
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
                  }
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
                    title:
                      "How effectively does the team keep you informed about building updates, notices, maintenance activities, and other important communications?",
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
                    title:
                      "How would you rate the responsiveness of the Finance & Accounts team to your queries?",
                    rateType: "smileys",
                    scaleColorMode: "colored",
                    displayMode: "buttons",
                    isRequired: true,
                  },
                  {
                    type: "rating",
                    name: "clarityAndAccuracyOfFinancialCommunication",
                    title:
                      "How satisfied are you with the clarity and accuracy of financial communication, including invoices, CAM charges, rent, and other applicable charges?",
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
                  }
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
                  }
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
                    name: "overallLikelihoodToRecommendTheArtGuildHouseToAnotherOrganization",
                    title: "Based on your experience, how likely are you to recommend The Art Guild House to another organization?",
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
                  }
                ],
              },
            ],
          },
        ],
      },
      updatedAt: new Date(),
    },
  });
