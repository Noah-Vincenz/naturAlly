

/*
Preference scenes are not final -> mostly just demo -> Perference strukture will be planed out later
*/
export const AllPreferenceData = [
  {
    key: "Design",
    translation: "Design",
    pageName: "PreferenceDesignTest",
    parent: null,
  },
  {
    key: "Notification",
    translation: "Notification",
    pageName: "PreferenceNotificationTest",
    parent: null,
  },
  {
    key: "Privacy",
    translation: "Privacy",
    pageName: "PreferencePrivacyTest",
    parent: null,
  },
  {
    key: "Security",
    translation: "Security",
    pageName: "PreferenceSecurityTest",
    parent: "PreferenceSecurityTestNavStack",
  },
  {
    key: "Account",
    translation: "Profile",
    pageName: "PreferenceProfile",
    parent: null,
  },

  {
    key: "Password",
    translation: "Password",
    pageName: "PreferenceSecurityPasswordTest",
    parent: "PreferenceSecurityTestNavStack",
  },
];
