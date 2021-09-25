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
    { id: 1, name: "Nachhaltige Wirtschaft & menschenwürdige Arbeit", categories: [categories.WOHLSTAND_GESUNDHEIT, categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 2, name: "Gesundheit", categories: [categories.WOHLSTAND_GESUNDHEIT], points: 1, selected: false },
    { id: 3, name: "Wasserqualität & Fischbestände", categories: [categories.WASSER_MEER, categories.UMWELT_PLANET], points: 1, selected: false },
    { id: 4, name: "Naturschutz & Biodiversität", categories: [categories.UMWELT_PLANET, categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 5, name: "Armut reduzieren", categories: [categories.WOHLSTAND_GESUNDHEIT, categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 6, name: "Ungleichheit reduzieren", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN, categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 7, name: "Sauberes Trinkwasser & sanitäre Anlagen", categories: [categories.WASSER_MEER, categories.WOHLSTAND_GESUNDHEIT], points: 1, selected: false },
    { id: 8, name: "Geschlechtergerechtigkeit", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN, categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 9, name: "Bildung", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN, categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 10, name: "Nachhaltige Produkte", categories: [categories.INNOVATION_TECHNOLOGIE, categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 11, name: "Nachhaltige Infrastruktur & Innovation", categories: [categories.INNOVATION_TECHNOLOGIE, categories.ENERGIE_WENDE], points: 1, selected: false },
    { id: 12, name: "Erneuerbare Energien", categories: [categories.ENERGIE_WENDE, categories.INNOVATION_TECHNOLOGIE], points: 1, selected: false },
    { id: 13, name: "Nachhaltiges Bauen", categories: [categories.ENERGIE_WENDE, categories.ROHSTOFFE_RESOURCEN], points: 1, selected: false },
    { id: 14, name: "Hunger reduzieren", categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT, categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 15, name: "nachhaltige Entwicklung", categories: [categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 16, name: "Klimaschutz", categories: [categories.UMWELT_PLANET], points: 1, selected: false },
    { id: 17, name: "Frieden & Rechtsstaatlichkeit", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false }
];

export const questionTwoOptions = [
    { id: 1, name: "Ja, das ist Voraussetzung, sonst werde ich nicht in das Produkt investieren.", points: 10, selected: false },
    { id: 2, name: "Ja, sehr gerne, ich werde mir die Zeit nehmen, das zu lesen.", points: 5, selected: false },
    { id: 3, name: "Nein, ich werde keine Zeit haben, das zu lesen.", points: 0, selected: false },
];

export const questionThreeOptions = [
    { id: 1, name: "Umweltschutz Kontroversen", categories: [categories.UMWELT_PLANET], points: 1, selected: false },
    { id: 2, name: "Kohle", categories: [categories.ROHSTOFFE_RESOURCEN], points: 1, selected: false },
    { id: 3, name: "Gentechnische veränderte Organismen (GMOs)", categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 4, name: "Ölförderung", categories: [categories.ROHSTOFFE_RESOURCEN], points: 1, selected: false },
    { id: 5, name: "Palmöl", categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 6, name: "Pestizide & Biozide", categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 7, name: "Kernenergie", categories: [categories.ENERGIE_WENDE], points: 1, selected: false },
    { id: 8, name: "Zivile Schusswaffen", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 9, name: "Menschenrechtsverletzung in der Lieferkette", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 10, name: "Arbeitnehmerrechtsverletzung in der Lieferkette", categories: [categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 11, name: "Rüstungsgüter", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 12, name: "Kontroverse Waffen wie Streumunition", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 13, name: "Cannabis", categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 14, name: "Forschung mit menschlichen Embryonen", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 15, name: "Tabakwaren", categories: [categories.WOHLSTAND_GESUNDHEIT], points: 1, selected: false },
    { id: 16, name: "Glücksspiel", categories: [categories.WOHLSTAND_GESUNDHEIT], points: 1, selected: false },
    { id: 17, name: "Abtreibung", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 18, name: "Pornografie", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 19, name: "Verhüttungsmittel", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 20, name: "Tierversuche", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 21, name: "Schweinefleisch basierende Produkte", categories: [categories.ERNAEHRUNG_LANDWIRTSCHAFT], points: 1, selected: false },
    { id: 22, name: "Gewaltsame Videospiele", categories: [categories.VERANTWORTUNGSBEWUSSTSEIN], points: 1, selected: false },
    { id: 23, name: "Alkohol", categories: [categories.WOHLSTAND_GESUNDHEIT], points: 1, selected: false },
    { id: 24, name: "Steuervermeidungsstrategien & identifizierte Verstösse", categories: [categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 25, name: "Nicht-Offenlegung von Vorstandsgehältern", categories: [categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 26, name: "Korruption Kontroversen", categories: [categories.LEADERSHIP_SUSTAINABILITY], points: 1, selected: false },
    { id: 27, name: "Keine Frauen im Vorstand oder Aufsichtsrat", categories: [categories.INNOVATION_TECHNOLOGIE], points: 1, selected: false }
];

export const questionFourOptions = [
    { id: 1, name: "Ich möchte, dass mein Geld so angelegt wird, dass es einen Beitrag zur Nachhaltigkeit leistet.", points: 10, selected: false },
    { id: 2, name: "Ich möchte, dass mein Geld so angelegt wird, dass Nachhaltigkeitskriterien besonders berücksichtigt werden, weil ich glaube, dass man damit auch mehr Geld verdienen kann.", points: 7, selected: false },
    { id: 3, name: "Ich möchte, dass mein Geld so angelegt wird, dass Aktivitäten ausgeschlossen werden, die nicht meinen Werten entsprechen.", points: 5, selected: false },
    { id: 4, name: "Ich möchte, dass mein Geld so angelegt wird, dass die Profite aus dem Investment gesteigert werden.", points: 0, selected: false },
];
