import React from "react";
import { render } from "@testing-library/react-native";
import { ProfileScreen } from "../../scenes/profile/ProfileScreen";

const getRiskProfileName =
  require("../../scenes/profile/ProfileScreen").__get__("getRiskProfileName");

//Snapshot testing can be activated as soon as the screen is not longer in heavy development
/*test("it renders correctly", async () => {
  const { toJSON, findByText } = render(<ProfileScreen />);
  expect(await findByText("Risiko Profil:")).not.toBeNull();
  expect(toJSON()).toMatchSnapshot();
});*/

test("returns the right Profile Name ", async () => {
  const { findByText } = render(<ProfileScreen />);
  expect(await findByText("Risiko Profil:")).not.toBeNull();
  expect(getRiskProfileName(1)).toBe("Conservative");
  expect(getRiskProfileName(2)).toBe("Moderatively Conservative");
  expect(getRiskProfileName(3)).toBe("Moderate");
  expect(getRiskProfileName(4)).toBe("Moderately Aggressive");
  expect(getRiskProfileName(5)).toBe("Aggressive");
});
