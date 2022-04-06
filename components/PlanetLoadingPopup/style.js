import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: "black",
    flex: 1,
  },
  headerContainer: {
    marginTop: 30,
  },
  logoImage: {
    width: 120,
    height: 120,
    alignSelf: "center",
    position: "relative",
    top: 20,
  },
  imagepopupbackground: {
    width: 335,
    height: 311,
    alignSelf: "center",
    zIndex: -1,
    marginTop: 30,
  },
  headingTextContainer: {
    marginTop: 50,
  },
  innerContainer: {
    width: 335,
    height: 311,
    alignSelf: "center",
    zIndex: -1,
    marginTop: -40,
  },
  headingText: {
    paddingLeft: 40,
    fontSize: 26,
    color: "white",
    fontFamily: "nettoPro",
    marginTop: 10,
  },
  paragraphContainer: {
    paddingLeft: 40,
    paddingRight: 30,
    marginTop: 10,
  },
  paragraphText: {
    fontSize: 13,
    color: "white",
    fontFamily: "nettoPro",
    color: "#C4C4C4",
    opacity: 0.6,
  },
  BottomContainer: {
    alignSelf: "center",
    marginTop: 100,
  },
  bottomImageLogo: {
    width: 68,
    height: 68,
  },
  loadingText: {
    textAlign: "center",
    fontSize: 20,
    fontFamily: "nettoPro",
    color: "#4F4F4F",
    marginTop: 10,
  },
  inputFielsContainer: {
    width: "90%",
    alignSelf: "center",
    marginTop: 60,
  },
  inputStyle: {
    borderBottomWidth: 0.6,
    borderColor: "grey",
    color: "#FF7035",
    fontFamily: "nettoPro",
  },
});
