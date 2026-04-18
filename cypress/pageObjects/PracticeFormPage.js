import { basePage } from "./basePage";
export class PracticeFormPage extends basePage {
  static get url() {
    return "/automation-practice-form";
  }
  //text fields
  static get firstName() {
    return cy.get("#firstName");
  }
  static get lastName() {
    return cy.get("#lastName");
  }
  static get userEmail() {
    return cy.get("#userEmail");
  }
  static get userNumber() {
    return cy.get("#userNumber");
  }
  static get currentAddress() {
    return cy.get("#currentAddress");
  }
  //other fields
  static get genderMale() {
    return cy.get('label[for="gender-radio-1"]');
  }
  static get dateInput() {
    return cy.get("#dateOfBirthInput");
  }
  static get monthSelect() {
    return cy.get(".react-datepicker__month-select");
  }
  static get yearSelect() {
    return cy.get(".react-datepicker__year-select");
  }

  static get day28() {
    return cy.get(".react-datepicker__day--028");
  }

  static get subjectsInput() {
    return cy.get("#subjectsInput");
  }
  static get hobbyMusic() {
    return cy.get('label[for="hobbies-checkbox-3"]');
  }

  static get uploadPicture() {
    return cy.get("#uploadPicture");
  }

  static get stateDropdown() {
    return cy.get("#state");
  }
  static get cityDropdown() {
    return cy.get("#city");
  }

  static get submitBtn() {
    return cy.get("#submit");
  }

  static get validationTable() {
    return cy.get(".table-responsive");
  }
}
