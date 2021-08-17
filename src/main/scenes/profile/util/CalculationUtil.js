import React from 'react';

export function getSymbolUrl(investorProfile, esgProfile) {
    if (investorProfile == 1) {
        if (esgProfile == 'RENDITE') {
            return require('resources/img/formen/esg/dreieck-originalgold.png');
        } else if (esgProfile == 'AUSSCHLUSS') {
            return require('resources/img/formen/esg/dreieck-originalgelb.png');
        } else if (esgProfile == 'ERFOLG') {
            return require('resources/img/formen/esg/dreieck-originalblau.png');
        } else {
            return require('resources/img/formen/esg/dreieck-originalgruen.png');
        }
    } else if (investorProfile == 4) {
        if (esgProfile == 'RENDITE') {
            return require('resources/img/formen/esg/kreis-originalgold.png');
        } else if (esgProfile == 'AUSSCHLUSS') {
            return require('resources/img/formen/esg/kreis-originalgelb.png');
        } else if (esgProfile == 'ERFOLG') {
            return require('resources/img/formen/esg/kreis-originalblau.png');
        } else {
            return require('resources/img/formen/esg/kreis-originalgruen.png');
        }
    } else if (investorProfile == 3) {
        if (esgProfile == 'RENDITE') {
            return require('resources/img/formen/esg/parallelogramm-originalgold.png');
        } else if (esgProfile == 'AUSSCHLUSS') {
            return esgProfile('resources/img/formen/esg/parallelogramm-originalgelb.png');
        } else if (esgProfilePoints == 'ERFOLG') {
            return require('resources/img/formen/esg/parallelogramm-originalblau.png');
        } else {
            return require('resources/img/formen/esg/parallelogramm-originalgruen.png');
        }
    } else if (investorProfile == 4) {
        if (esgProfile == 'RENDITE') {
            return require('resources/img/formen/esg/quadrat-originalgold.png');
        } else if (esgProfile == 'AUSSCHLUSS') {
            return require('resources/img/formen/esg/quadrat-originalgelb.png');
        } else if (esgProfile == 'ERFOLG') {
            return require('resources/img/formen/esg/quadrat-originalblau.png');
        } else {
            return require('resources/img/formen/esg/quadrat-originalgruen.png');
        }
    } else { // 5
        if (esgProfile == 'RENDITE') {
            return require('resources/img/formen/esg/rechtwinkel-dreieck-originalgold.png');
        } else if (esgProfile == 'AUSSCHLUSS') {
            return require('resources/img/formen/esg/rechtwinkel-dreieck-originalgelb.png');
        } else if (esgProfile == 'ERFOLG') {
            return require('resources/img/formen/esg/rechtwinkel-dreieck-originalblau.png');
        } else {
            return require('resources/img/formen/esg/rechtwinkel-dreieck-originalgruen.png');
        }
    }
}