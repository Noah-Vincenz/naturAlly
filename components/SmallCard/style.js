import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: "#272727",
    borderColor: "#404040",
    borderWidth: 1,
    padding: 15,
    borderRadius: 10,
  },
  innerContainer: {
    flexDirection: "row",
  },
  logoContainer: {
    justifyContent: "center",
  },
  imgLogo: {
    width: 34,
    height: 34,
  },
  nameContainer: {
    justifyContent: "center",
    marginLeft: 12,
  },
  textone: {
    fontSize: 14,
    color: "#F7F7F7",
    fontFamily: "nettoPro",
  },
  textTwo: {
    fontSize: 12,
    color: "#C4C4C4",
    opacity: 0.6,
    fontFamily: "nettoPro",
    marginTop: 2,
  },
});
