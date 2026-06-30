import { StyleSheet } from "react-native";
import { Colors, Radius, Spacing, Typography } from "../../../theme";

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: Radius.round,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    color: Colors.white,
    fontSize: Typography.body,
    fontWeight: "600",
  },

  disabled: {
    opacity: 0.5,
  },
});

export default styles;