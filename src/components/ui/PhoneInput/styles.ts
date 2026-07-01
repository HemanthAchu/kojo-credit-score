import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    marginBottom: 8,
  },

  label: {
    fontSize: 16,
    fontWeight: "400",
    color: "#1F2937",
    marginBottom: 8,
    lineHeight: 16,
    letterSpacing: 0.16,
    fontFamily: "SF Pro",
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
    justifyContent: "center",
    width: 65,
    height: 50,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 16,
    paddingTop: 1,
    paddingRight: 20,
    paddingBottom: 1,
    paddingLeft: 20,
    backgroundColor: "#fff",
    gap: 10, 
  },

  callingCode: {
    fontSize: 15,
    fontWeight: "500",
    marginLeft: 7,
  },

  input: {
    flex: 1,
    paddingHorizontal: 16,
    fontSize: 14,
    width: 65,
    height: 50,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 16,
    paddingTop: 1,
    paddingRight: 20,
    paddingBottom: 1,
    paddingLeft: 20,
    backgroundColor: "#fff",
  },
});
