import { StyleSheet } from "react-native";
import { Colors, Radius, Spacing, Typography } from "../../../theme";

const styles = StyleSheet.create({
  button: {
    height:
46,    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonText: {
    color: Colors.white,
    fontSize: Typography.body,
    fontWeight: "600",
    height:26
  },

  disabled: {
    opacity: 0.5,
  },
});

export default styles;