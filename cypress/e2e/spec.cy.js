import { PracticeFormPage } from "../pageObjects/PracticeFormPage";
describe("Final task", () => {
  it("Scenario 1", () => {
    PracticeFormPage.visit();
    //info
    PracticeFormPage.firstName.type("John");
    PracticeFormPage.lastName.type("Doe");
    PracticeFormPage.userEmail.type("john@doe.com");
    PracticeFormPage.genderMale.click();
    PracticeFormPage.userNumber.type("1234567890");
    //date selection
    PracticeFormPage.dateInput.click();
    PracticeFormPage.yearSelect.select("1930");
    PracticeFormPage.monthSelect.select("February");
    cy.get(".react-datepicker__day--028")
      .not(".react-datepicker__day--outside-month")
      .click();
    //subject select
    PracticeFormPage.subjectsInput.type("Eco");
    cy.contains("Economics").click({ force: true });

    PracticeFormPage.hobbyMusic.click();
    //image
    PracticeFormPage.uploadPicture.selectFile("files/photo1.jpg");
    //address
    PracticeFormPage.currentAddress.type("Some Street 123");
    //state and city
    PracticeFormPage.stateDropdown.click();
    cy.contains("NCR").click();
    PracticeFormPage.cityDropdown.click();
    cy.contains("Delhi").click();
    //sumbit
    PracticeFormPage.submitBtn.click({ force: true });
    //validate results
    PracticeFormPage.validationTable.should("contain.text", "John Doe");
    PracticeFormPage.validationTable.should("contain.text", "john@doe.com");
    PracticeFormPage.validationTable.should("contain.text", "28 February");
    PracticeFormPage.validationTable.should("contain.text", "Economics");
    PracticeFormPage.validationTable.should("contain.text", "Music");
    PracticeFormPage.validationTable.should("contain.text", "NCR Delhi");
  });
});
