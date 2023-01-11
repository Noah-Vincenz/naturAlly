export interface OptionsModel {
  success: Function;
  error: Function;
}
export interface UserUpdateModel {
  colorSelection: String;
  dateOfBirth: String;
  postCode: String;
}

export interface Userdelete {
  consentId: String
}

export interface NaturallyPointsModel {
  naturallyPoints: Number;
}

export interface deleteuserModel {
  email: String;
}
export interface MyFamilyDataModel {
  myFamily: {
    spouse: {
      partnerName: String,
      dateOfBirth: String,
    },
    childrens: [
      {
        childName: String,
        dateOfBirth: String,
      },
    ],
  };
}
