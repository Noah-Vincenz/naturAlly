import React from 'react';

export const categories = {
	WOHLSTAND_GESUNDHEIT: "Wohlstand & Gesundheit",
	UMWELT_PLANET: "Umwelt & Planet",
	WASSER_MEER: "Wasser & Meer",
	ERNAEHRUNG_LANDWIRTSCHAFT: "Ernährung & Landwirtschaft",
    LEADERSHIP_SUSTAINABILITY: "Leadership & Sustainability",
    INNOVATION_TECHNOLOGIE: "Innovation & Technologie",
    ENERGIE_WENDE: "Energie & Wende",
    ROHSTOFFE_RESOURCEN: "Rohstoffe & Resourcen",
    VERANTWORTUNGSBEWUSSTSEIN: "Verantwortungsbewusstsein",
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
    [categories.VERANTWORTUNGSBEWUSSTSEIN]: 0.694
}

export const questionOneOptions = [
    { id: 1, name: "a1", categories: [categories.WOHLSTAND_GESUNDHEIT, categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 2, name: "a2", categories: [categories.WOHLSTAND_GESUNDHEIT], points: 1, selected: false },
    { id: 3, name: "a3", categories: [categories.WASSER_MEER, categories.UMWELT_PLANET], points: 1, selected: false },
    { id: 4, name: "a4", categories: [categories.UMWELT_PLANET, categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 5, name: "a5", categories: [categories.WOHLSTAND_GESUNDHEIT, categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 6, name: "a6", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN, categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 7, name: "a7", categories: [categories.WASSER_MEER, categories.WOHLSTAND_GESUNDHEIT], points: 1, selected: false },
    { id: 8, name: "a8", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN, categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 9, name: "a9", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN, categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 10, name: "a10", categories: [categories.INNOVATION_TECHNOLOGIE, categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 11, name: "a11", categories: [categories.INNOVATION_TECHNOLOGIE, categories.ENERGIE_WENDE], points: 1, selected: false },
    { id: 12, name: "a12", categories: [categories.ENERGIE_WENDE, categories.INNOVATION_TECHNOLOGIE], points: 1, selected: false },
    { id: 13, name: "a13", categories: [categories.ENERGIE_WENDE, categories.ROHSTOFFE_RESOURCEN], points: 1, selected: false },
    { id: 14, name: "a14", categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT, categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 15, name: "a15", categories: [categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 16, name: "a16", categories: [categories.UMWELT_PLANET], points: 1, selected: false },
    { id: 17, name: "a17", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false }
];

export const questionTwoOptions = [
    { id: 1, name: "a1", points: 10, selected: false },
    { id: 2, name: "a2", points: 5, selected: false },
    { id: 3, name: "a3", points: 0, selected: false },
];

export const questionThreeOptions = [
    { id: 1, name: "a1", categories: [categories.UMWELT_PLANET], points: 1, selected: false },
    { id: 2, name: "a2", categories: [categories.ROHSTOFFE_RESOURCEN], points: 1, selected: false },
    { id: 3, name: "a3", categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 4, name: "a4", categories: [categories.ROHSTOFFE_RESOURCEN], points: 1, selected: false },
    { id: 5, name: "a5", categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 6, name: "a6", categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 7, name: "a7", categories: [categories.ENERGIE_WENDE], points: 1, selected: false },
    { id: 8, name: "a8", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 9, name: "a9", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 10, name: "a10", categories: [categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 11, name: "a11", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 12, name: "a12", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 13, name: "a13", categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 14, name: "a14", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 15, name: "a15", categories: [categories.WOHLSTAND_GESUNDHEIT], points: 1, selected: false },
    { id: 16, name: "a16", categories: [categories.WOHLSTAND_GESUNDHEIT], points: 1, selected: false },
    { id: 17, name: "a17", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 18, name: "a18", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 19, name: "a19", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 20, name: "a20", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 21, name: "a21", categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 22, name: "a22", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 23, name: "a23", categories: [categories.WOHLSTAND_GESUNDHEIT], points: 1, selected: false },
    { id: 24, name: "a24", categories: [categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 25, name: "a25", categories: [categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 26, name: "a26", categories: [categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 27, name: "a27", categories: [categories.INNOVATION_TECHNOLOGIE], points: 1, selected: false }
];

export const questionFourOptions = [
    { id: 1, name: "a1", points: 10, selected: false },
    { id: 2, name: "a2", points: 7, selected: false },
    { id: 3, name: "a3", points: 5, selected: false },
    { id: 4, name: "a4", points: 0, selected: false },
];
