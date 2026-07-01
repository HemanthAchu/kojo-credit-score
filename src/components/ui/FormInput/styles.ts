import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    marginBottom: 10,
    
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
    color: "red",
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 16,

    paddingRight: 20,

    paddingLeft: 20,
    backgroundColor: "#fff",
     fontSize: 14,
    borderColor: "#D1D5DB",
    color: "#111827",
  },
});
