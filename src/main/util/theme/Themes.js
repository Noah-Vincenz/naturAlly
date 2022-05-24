import {
  GREY_EXTRA_DARK,
  DARK_BACKGROUND,
  GREY_DARK,
  GREY_EXTRA_LIGHT,
  GREY_LIGHT,
  ORANGE_RISK,
  ORANGE_RISK_UNSELECTED,
  BLACK,
  WHITE,
  WHITE_DARK,
  GREY_MEDIUM,
  PRIMARY_ORANGE_DARK,
  PRIMARY_ORANGE_LIGHT,
  GREEN_DARK
} from "../../resources/styles/colours";

const DARK = "Dark"
const LIGHT = "Light"

export const DarkTheme = {
  mode: DARK,
  BLACK: BLACK,
  WHITE: WHITE,
  ORANGE:PRIMARY_ORANGE_DARK,

  PRIMARY_BACKGROUND_COLOR: DARK_BACKGROUND,
  SECONDARY_BACKGROUND_COLOR: GREY_EXTRA_DARK, //used for Header,Menus,

  RADIO_BUTTON_BACKGROUND_COLOR:GREY_EXTRA_LIGHT ,

  PRIMARY_BORDER_COLOR:GREY_DARK, //used for visible Borders,Lines
  SECONDARY_BORDER_COLOR:GREY_MEDIUM, //used for more visible Borders,Lines

  PRIMARY_TEXT_COLOR: WHITE_DARK, //used for all normal Texts,
  SECONDARY_TEXT_COLOR: GREY_MEDIUM,//used for less importend text like Remarks,
  TERTIARY_TEXT_COLOR: GREY_DARK,//used for Placeholders, Buttons

  PRIMARY_BUTTON_COLOR: PRIMARY_ORANGE_DARK,//used for Button Background color
  SECONDARY_BUTTON_COLOR: GREY_DARK,//used for disabled Buttons

  BUTTON_TEXT_COLOR: DARK_BACKGROUND,//used for Button Text

  MENU_TEXT_COLOR_UNFOCUSED: GREY_LIGHT, //used for Menu Text when unfocused
  MENU_TEXT_COLOR_FOCUSED: PRIMARY_ORANGE_DARK, //used for Menu Text when focused

  MENU_ITEM_COLOR_SELECTED: ORANGE_RISK_UNSELECTED,//used for Menu items when focused
  
  PRIMARY_GREEN: "#7FD167",
  GREEN_MERCURY: "#68AA6D",
  GREEN_URANUS : "#458A7B",
  YELLOW_VENUS: "#FFF34E",
  YELLOW_SATURN: "#F7BD58",
  BLUE_EARTH: "#5EBAFC",
  BLUE_NEPTUNE: "#5DA0BF",
  RED_MARS: "#EA718B"
};

export const LightTheme = {
  mode: LIGHT,
  BLACK: BLACK,
  WHITE: WHITE,
  ORANGE: PRIMARY_ORANGE_LIGHT,
 
  PRIMARY_BACKGROUND_COLOR: WHITE,//used for all Major Backgrounds
  SECONDARY_BACKGROUND_COLOR: GREY_LIGHT, //used for Header,Menus,

  RADIO_BUTTON_BACKGROUND_COLOR:GREY_EXTRA_LIGHT ,

  PRIMARY_BORDER_COLOR:GREY_MEDIUM, //used for visible Borders,Lines
  SECONDARY_BORDER_COLOR:GREEN_DARK, //used for more visible Borders,Lines
  
  PRIMARY_TEXT_COLOR: DARK_BACKGROUND, //used for all normal Texts,
  SECONDARY_TEXT_COLOR:  GREY_DARK,//used for less importend text like Remarks,
  TERTIARY_TEXT_COLOR: GREY_MEDIUM,//used for Placeholders, Buttons

  PRIMARY_BUTTON_COLOR: PRIMARY_ORANGE_LIGHT,//used for Button Background color
  SECONDARY_BUTTON_COLOR: GREY_DARK,//used for disabled Buttons

  BUTTON_TEXT_COLOR: WHITE,//used for Button Text

  MENU_TEXT_COLOR_UNFOCUSED: GREY_DARK, //used for Menu Text when unfocused
  MENU_TEXT_COLOR_FOCUSED: PRIMARY_ORANGE_LIGHT, //used for Menu Text when focused

  MENU_ITEM_COLOR_SELECTED: PRIMARY_ORANGE_LIGHT,//used for Menu items when focused
 
  PRIMARY_GREEN: "#4D9F39",
  GREEN_MERCURY: "#397A41",
  GREEN_URANUS: "#105C4F",
  BLUE_NEPTUNE: "#1A486A",
  YELLOW_SATURN: "#C18D28",
  YELLOW_VENUS: "#F9C100",
  RED_MARS: "#A01641",
  BLUE_EARTH: "#0D8AC9"
};
