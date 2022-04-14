import {
    BLACK,
    WHITE_DARK,
    PRIMARY_ORANGE_LIGHT,
    PRIMARY_ORANGE_DARK,
    GREY_MEDIUM,
    GREY_EXTRA_DARK,
    GREY_EXTRA_DARK_1,
    GREY_DARK
} from "../../resources/styles/colours";

const DARK = "Dark"
const LIGHT = "Light"

export const DarkTheme = {
    isEnabled:false,
    mode: DARK,
    PRIMARY_BACKGROUND_COLOR: BLACK,
    ORANGE:PRIMARY_ORANGE_DARK,
    // mode: DARK,
    // WHITE_DARK = '#F7F7F7', // highest emphasis text items
    // GREY_MEDIUM = '#C4C4C4',
    // GREY_MEDIUM_1 = "#373737",
    // GREY_DARK = '#4F4F4F',
    // PRIMARY_ORANGE_DARK = "#FF7035",
    // BLACK = '#000000',
    // GREY_EXTRA_DARK = '#404040',
    // GREY_EXTRA_DARK_1 = '#272727',
    // YELLOW = '#FFF34E',
    // YELLOW_1 = '#fff133',
    // YELLOW_2 = '#fff01a',

    // DARK_1 = "#333333",
    // DARK_2 = "#262626",
    // DARK_3 = "#1a1a1a",
    PRIMARY_TEXT_COLOR: WHITE_DARK, //used for all normal Texts,
    SECONDARY_TEXT_COLOR:  GREY_MEDIUM
};

export const LightTheme = {
    isEnabled:true,
    mode: LIGHT,
    PRIMARY_BACKGROUND_COLOR: WHITE_DARK,
    ORANGE: PRIMARY_ORANGE_LIGHT,
    PRIMARY_TEXT_COLOR: GREY_EXTRA_DARK_1, //used for all normal Texts,
    SECONDARY_TEXT_COLOR:  GREY_DARK,
};














// import {
//     GREY_EXTRA_DARK,
//     DARK_BACKGROUND,
//     GREY_DARK,
//     GREY_EXTRA_LIGHT,
//     GREY_LIGHT,
//     ORANGE_RISK,
//     ORANGE_RISK_UNSELECTED,
//     BLACK,
//     WHITE,
//     WHITE_DARK,
//     GREY_MEDIUM,
//     PRIMARY_ORANGE_DARK,
//     PRIMARY_ORANGE_LIGHT
//   } from "../../resources/styles/colours";

//   const DARK = "Dark"
//   const LIGHT = "Light"

//   export const DarkTheme = {
//     mode: DARK,
//     BLACK: BLACK,
//     WHITE: WHITE,
//     ORANGE:PRIMARY_ORANGE_DARK,

//     PRIMARY_BACKGROUND_COLOR: DARK_BACKGROUND,
//     SECONDARY_BACKGROUND_COLOR: GREY_EXTRA_DARK, //used for Header,Menus,

//     RADIO_BUTTON_BACKGROUND_COLOR:GREY_EXTRA_LIGHT ,

//     PRIMARY_BORDER_COLOR:GREY_DARK, //used for visible Borders,Lines

//     PRIMARY_TEXT_COLOR: WHITE_DARK, //used for all normal Texts,
//     SECONDARY_TEXT_COLOR:  GREY_MEDIUM,//used for less importend text like Remarks,
//     TERTIARY_TEXT_COLOR: GREY_DARK,//used for Placeholders, Buttons

//     PRIMARY_BUTTON_COLOR: PRIMARY_ORANGE_DARK,//used for Button Background color
//     SECONDARY_BUTTON_COLOR: GREY_DARK,//used for disabled Buttons

//     BUTTON_TEXT_COLOR: DARK_BACKGROUND,//used for Button Text

//     MENU_TEXT_COLOR_UNFOCUSED: GREY_LIGHT, //used for Menu Text when unfocused
//     MENU_TEXT_COLOR_FOCUSED: PRIMARY_ORANGE_DARK, //used for Menu Text when focused

//     MENU_ITEM_COLOR_SELECTED: ORANGE_RISK_UNSELECTED,//used for Menu items when focused

//     PRIMARY_GREEN: "#7FD167",
//     SECONDERY_GREEN: "#68AA6D",
//     TERTIARY_GREEN: "#458A7B",
//     PRIMARY_YELLOW: "#FFF34E",
//     SECONDARY_YELLOW: "#F7BD58",
//     PRIMARY_BLUE: "#5EBAFC",
//     SECONDARY_BLUE: "#5DA0BF",
//     PRIMARY_RED: "#EA718B" 
//   };

//   export const LightTheme = {
//     mode: LIGHT,
//     BLACK: BLACK,
//     WHITE: WHITE,
//     ORANGE: PRIMARY_ORANGE_LIGHT,

//     PRIMARY_BACKGROUND_COLOR: WHITE,//used for all Major Backgrounds
//     SECONDARY_BACKGROUND_COLOR: GREY_LIGHT, //used for Header,Menus,

//     RADIO_BUTTON_BACKGROUND_COLOR:GREY_EXTRA_LIGHT ,

//     PRIMARY_BORDER_COLOR:GREY_DARK, //used for visible Borders,Lines

//     PRIMARY_TEXT_COLOR: DARK_BACKGROUND, //used for all normal Texts,
//     SECONDARY_TEXT_COLOR:  GREY_DARK,//used for less importend text like Remarks,
//     TERTIARY_TEXT_COLOR: GREY_MEDIUM,//used for Placeholders, Buttons

//     PRIMARY_BUTTON_COLOR: PRIMARY_ORANGE_LIGHT,//used for Button Background color
//     SECONDARY_BUTTON_COLOR: GREY_DARK,//used for disabled Buttons

//     BUTTON_TEXT_COLOR: WHITE,//used for Button Text

//     MENU_TEXT_COLOR_UNFOCUSED: GREY_DARK, //used for Menu Text when unfocused
//     MENU_TEXT_COLOR_FOCUSED: PRIMARY_ORANGE_LIGHT, //used for Menu Text when focused

//     MENU_ITEM_COLOR_SELECTED: PRIMARY_ORANGE_LIGHT,//used for Menu items when focused

//     PRIMARY_GREEN: "#4D9F39",
//     SECONDERY_GREEN: "#397A41",
//     TERTIARY_GREEN: "#105C4F",
//     PRIMARY_YELLOW: "#F9C100",
//     SECONDARY_YELLOW: "#C18D28",
//     PRIMARY_BLUE: "#0D8AC9",
//     SECONDARY_BLUE: "#1A486A",
//     PRIMARY_RED: "#A01641"
//   };
