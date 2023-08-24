// eslint-disable-next-line no-unused-vars
import React from 'react';

export const categories = {
  WOHLSTAND_GESUNDHEIT: 'Profile.ESG.ESGCategories.WohlstandGesundheit',
  UMWELT_PLANET: 'Profile.ESG.ESGCategories.UmweltPlanet',
  WASSER_MEER: 'Profile.ESG.ESGCategories.WasserMeer',
  ERNAEHRUNG_LANDWIRTSCHAFT:
    'Profile.ESG.ESGCategories.ErnährungLandwirtschaft',
  LEADERSHIP_SUSTAINABILITY:
    'Profile.ESG.ESGCategories.LeadershipSustainability',
  INNOVATION_TECHNOLOGIE: 'Profile.ESG.ESGCategories.InnovationTechnologie',
  ENERGIE_WENDE: 'Profile.ESG.ESGCategories.EnergieWende',
  ROHSTOFFE_RESOURCEN: 'Profile.ESG.ESGCategories.RohstoffeResourcen',
  VERANTWORTUNGSBEWUSSTSEIN:
    'Profile.ESG.ESGCategories.Verantwortungsbewusstsein',
};

export function getColourFromCategoryAndTheme(category, theme) {
  if (
    category === categories.WOHLSTAND_GESUNDHEIT ||
    category === categories.UMWELT_PLANET
  ) {
    return theme.GREEN_MERCURY;
  } else if (category === categories.WASSER_MEER) {
    return theme.BLUE_EARTH;
  } else if (category === categories.ERNAEHRUNG_LANDWIRTSCHAFT) {
    return theme.BLUE_NEPTUNE;
  } else if (category === categories.LEADERSHIP_SUSTAINABILITY) {
    return theme.RED_MARS;
  } else if (category === categories.INNOVATION_TECHNOLOGIE) {
    return theme.ORANGE_SUN;
  } else if (category === categories.ENERGIE_WENDE) {
    return theme.YELLOW_VENUS;
  } else if (category === categories.ROHSTOFFE_RESOURCEN) {
    return theme.YELLOW_SATURN;
  } else {
    // categories.VERANTWORTUNGSBEWUSSTSEIN
    return theme.GREEN_URANUS;
  }
}

export const weightingsDict = {
  [categories.WOHLSTAND_GESUNDHEIT]: 1.587,
  [categories.UMWELT_PLANET]: 2.778,
  [categories.WASSER_MEER]: 5.555,
  [categories.ERNAEHRUNG_LANDWIRTSCHAFT]: 1.389,
  [categories.LEADERSHIP_SUSTAINABILITY]: 1.234,
  [categories.INNOVATION_TECHNOLOGIE]: 2.778,
  [categories.ENERGIE_WENDE]: 2.778,
  [categories.ROHSTOFFE_RESOURCEN]: 3.703,
  [categories.VERANTWORTUNGSBEWUSSTSEIN]: 0.694,
};

export const questionOneOptions = [
  {
    id: 1,
    name: 'a1',
    categories: [
      categories.WOHLSTAND_GESUNDHEIT,
      categories.LEADERSHIP_SUSTAINABILITY,
    ],
    points: 1,
    selected: false,
  },
  {
    id: 2,
    name: 'a2',
    categories: [categories.WOHLSTAND_GESUNDHEIT],
    points: 1,
    selected: false,
  },
  {
    id: 3,
    name: 'a3',
    categories: [categories.WASSER_MEER, categories.UMWELT_PLANET],
    points: 1,
    selected: false,
  },
  {
    id: 4,
    name: 'a4',
    categories: [
      categories.UMWELT_PLANET,
      categories.ERNAEHRUNG_LANDWIRTSCHAFT,
    ],
    points: 1,
    selected: false,
  },
  {
    id: 5,
    name: 'a5',
    categories: [
      categories.WOHLSTAND_GESUNDHEIT,
      categories.VERANTWORTUNGSBEWUSSTSEIN,
    ],
    points: 1,
    selected: false,
  },
  {
    id: 6,
    name: 'a6',
    categories: [
      categories.VERANTWORTUNGSBEWUSSTSEIN,
      categories.LEADERSHIP_SUSTAINABILITY,
    ],
    points: 1,
    selected: false,
  },
  {
    id: 7,
    name: 'a7',
    categories: [categories.WASSER_MEER, categories.WOHLSTAND_GESUNDHEIT],
    points: 1,
    selected: false,
  },
  {
    id: 8,
    name: 'a8',
    categories: [
      categories.VERANTWORTUNGSBEWUSSTSEIN,
      categories.LEADERSHIP_SUSTAINABILITY,
    ],
    points: 1,
    selected: false,
  },
  {
    id: 9,
    name: 'a9',
    categories: [
      categories.VERANTWORTUNGSBEWUSSTSEIN,
      categories.LEADERSHIP_SUSTAINABILITY,
    ],
    points: 1,
    selected: false,
  },
  {
    id: 10,
    name: 'a10',
    categories: [
      categories.INNOVATION_TECHNOLOGIE,
      categories.ERNAEHRUNG_LANDWIRTSCHAFT,
    ],
    points: 1,
    selected: false,
  },
  {
    id: 11,
    name: 'a11',
    categories: [categories.INNOVATION_TECHNOLOGIE, categories.ENERGIE_WENDE],
    points: 1,
    selected: false,
  },
  {
    id: 12,
    name: 'a12',
    categories: [categories.ENERGIE_WENDE, categories.INNOVATION_TECHNOLOGIE],
    points: 1,
    selected: false,
  },
  {
    id: 13,
    name: 'a13',
    categories: [categories.ENERGIE_WENDE, categories.ROHSTOFFE_RESOURCEN],
    points: 1,
    selected: false,
  },
  {
    id: 14,
    name: 'a14',
    categories: [
      categories.ERNAEHRUNG_LANDWIRTSCHAFT,
      categories.VERANTWORTUNGSBEWUSSTSEIN,
    ],
    points: 1,
    selected: false,
  },
  {
    id: 15,
    name: 'a15',
    categories: [categories.LEADERSHIP_SUSTAINABILITY],
    points: 1,
    selected: false,
  },
  {
    id: 16,
    name: 'a16',
    categories: [categories.UMWELT_PLANET],
    points: 1,
    selected: false,
  },
  {
    id: 17,
    name: 'a17',
    categories: [categories.VERANTWORTUNGSBEWUSSTSEIN],
    points: 1,
    selected: false,
  },
];

export const questionTwoOptions = [
  {id: 18, name: 'b18', points: 10, selected: false},
  {id: 19, name: 'b19', points: 5, selected: false},
  {id: 20, name: 'b20', points: 0, selected: false},
];

export const questionThreeOptions = [
  {
    id: 21,
    name: 'c21',
    categories: [categories.UMWELT_PLANET],
    points: 1,
    selected: false,
  },
  {
    id: 22,
    name: 'c22',
    categories: [categories.ROHSTOFFE_RESOURCEN],
    points: 1,
    selected: false,
  },
  {
    id: 23,
    name: 'c23',
    categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT],
    points: 1,
    selected: false,
  },
  {
    id: 24,
    name: 'c24',
    categories: [categories.ROHSTOFFE_RESOURCEN],
    points: 1,
    selected: false,
  },
  {
    id: 25,
    name: 'c25',
    categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT],
    points: 1,
    selected: false,
  },
  {
    id: 26,
    name: 'c26',
    categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT],
    points: 1,
    selected: false,
  },
  {
    id: 27,
    name: 'c27',
    categories: [categories.ENERGIE_WENDE],
    points: 1,
    selected: false,
  },
  {
    id: 28,
    name: 'c28',
    categories: [categories.VERANTWORTUNGSBEWUSSTSEIN],
    points: 1,
    selected: false,
  },
  {
    id: 29,
    name: 'c29',
    categories: [categories.VERANTWORTUNGSBEWUSSTSEIN],
    points: 1,
    selected: false,
  },
  {
    id: 30,
    name: 'c30',
    categories: [categories.LEADERSHIP_SUSTAINABILITY],
    points: 1,
    selected: false,
  },
  {
    id: 31,
    name: 'c31',
    categories: [categories.VERANTWORTUNGSBEWUSSTSEIN],
    points: 1,
    selected: false,
  },
  {
    id: 32,
    name: 'c32',
    categories: [categories.VERANTWORTUNGSBEWUSSTSEIN],
    points: 1,
    selected: false,
  },
  {
    id: 33,
    name: 'c33',
    categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT],
    points: 1,
    selected: false,
  },
  {
    id: 34,
    name: 'c34',
    categories: [categories.VERANTWORTUNGSBEWUSSTSEIN],
    points: 1,
    selected: false,
  },
  {
    id: 35,
    name: 'c35',
    categories: [categories.WOHLSTAND_GESUNDHEIT],
    points: 1,
    selected: false,
  },
  {
    id: 36,
    name: 'c36',
    categories: [categories.WOHLSTAND_GESUNDHEIT],
    points: 1,
    selected: false,
  },
  {
    id: 37,
    name: 'c37',
    categories: [categories.VERANTWORTUNGSBEWUSSTSEIN],
    points: 1,
    selected: false,
  },
  {
    id: 38,
    name: 'c38',
    categories: [categories.VERANTWORTUNGSBEWUSSTSEIN],
    points: 1,
    selected: false,
  },
  {
    id: 39,
    name: 'c39',
    categories: [categories.VERANTWORTUNGSBEWUSSTSEIN],
    points: 1,
    selected: false,
  },
  {
    id: 40,
    name: 'c40',
    categories: [categories.VERANTWORTUNGSBEWUSSTSEIN],
    points: 1,
    selected: false,
  },
  {
    id: 41,
    name: 'c41',
    categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT],
    points: 1,
    selected: false,
  },
  {
    id: 42,
    name: 'c42',
    categories: [categories.VERANTWORTUNGSBEWUSSTSEIN],
    points: 1,
    selected: false,
  },
  {
    id: 43,
    name: 'c43',
    categories: [categories.WOHLSTAND_GESUNDHEIT],
    points: 1,
    selected: false,
  },
  {
    id: 44,
    name: 'c44',
    categories: [categories.LEADERSHIP_SUSTAINABILITY],
    points: 1,
    selected: false,
  },
  {
    id: 45,
    name: 'c45',
    categories: [categories.LEADERSHIP_SUSTAINABILITY],
    points: 1,
    selected: false,
  },
  {
    id: 46,
    name: 'c46',
    categories: [categories.LEADERSHIP_SUSTAINABILITY],
    points: 1,
    selected: false,
  },
  {
    id: 47,
    name: 'c47',
    categories: [categories.INNOVATION_TECHNOLOGIE],
    points: 1,
    selected: false,
  },
];

export const questionFourOptions = [
  {id: 48, name: 'd48', points: 10, selected: false},
  {id: 49, name: 'd49', points: 7, selected: false},
  {id: 50, name: 'd50', points: 5, selected: false},
  {id: 51, name: 'd51', points: 0, selected: false},
];
