import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "black",
    flex: 1,
  },
  headerContainer: {
    marginTop: 30,
  },
  smallCardContainer: {
    marginTop: 40,
    width: "90%",
    alignSelf: "center",
  },
  riskProfilecard: {
    backgroundColor: "#272727",
    borderColor: "#404040",
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
    width: "90%",
    alignSelf: "center",
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  riskProfileTextContainer: {
    justifyContent: "center",
  },
  NumberContainer: {
    backgroundColor: "black",
    width: 28,
    height: 28,
    justifyContent: "center",
    borderRadius: 14,
  },
  paragraphTextContainer: {
    width: "90%",
    alignSelf: "center",
    marginTop: 20,
  },
  AccessbuttonContainer: {
    width: "90%",
    alignSelf: "center",
    marginTop: 30,
  },
  completeRiskBtnContainer:{
    width: "90%",
    alignSelf: "center",
    marginTop: 23
  }
});
