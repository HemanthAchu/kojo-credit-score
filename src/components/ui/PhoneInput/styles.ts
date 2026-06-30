import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    marginBottom: 20,
  },

  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
    marginBottom: 8,
  },

  required: {
    color: "#EF4444",
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  countryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: 75,
    height: 46,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 19,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },

  callingCode: {
    fontSize: 15,
    fontWeight: "500",
    marginLeft: 7,
  },

  input: {
    flex: 1,
    height: 46,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    fontSize: 16,
  },
});
