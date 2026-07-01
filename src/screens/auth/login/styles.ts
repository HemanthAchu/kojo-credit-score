import { StyleSheet } from "react-native";
import { Colors } from "../../../theme";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  inner: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginTop: 30,
  },
  logo: {
    width: 280,
    height: 140,
  },
  subtitle: {
    fontSize: 23,
    fontWeight: "400",
    color: Colors.primary,
    marginTop: 8,
    textAlign: "center",

    transform: [{ translateY: -37 }],
  },

  card: {
    backgroundColor: Colors.primary,
    borderRadius: 20,
    padding: 20,
    elevation: 5,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
  desc: {
    color: Colors.textSecondary,
    marginBottom: 15,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 12,
    marginTop: 10,
  },

  input: {
    flex: 1,
    padding: 12,
    marginLeft: 8,
  },

  error: {
    color: "red",
    fontSize: 12,
    marginTop: 5,
  },

  forgot: {
    textAlign: "right",
    color: Colors.primary,
    marginTop: 10,
  },

  button: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },

  buttonText: {
    color: Colors.white,
    fontWeight: "bold",
  },

  signup: {
    textAlign: "center",
    color: Colors.textSecondary,
  },
  rowInput: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  countryBox: {
    padding: 12,
    borderWidth: 1,
    borderColor: Colors.textSecondary,
    borderRadius: 10,
    marginRight: 10,
  },

  inputFlex: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.white,
    padding: 12,
    borderRadius: 10,
  },

  label: {
    marginTop: 10,
    marginBottom: 5,
    fontSize: 13,
    color: Colors.black,
    fontWeight: "500",
  },

  biometricRow: {
    flexDirection: "row",
    alignItems: "center",
    width: 158,
    height: 24,
    marginVertical: 10,
    marginBottom:35
  },

  biometricText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: "300",
    color: Colors.gray,
  },
  keepRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
    alignItems: "center",
  },

  textStyle: {
    fontFamily: "SF Pro",
    fontWeight: "400",
    fontSize: 13,
    lineHeight: 13,
    letterSpacing: 0.13,
    color: Colors.gray,
    opacity: 1,
    width: 116,
    height: 16,
  },
  signupText: {
    fontFamily: "SF Pro",
    fontWeight: "400",
    fontSize: 13,
    lineHeight: 13,
    letterSpacing: 0.13,
    color: Colors.gray,
  },

  signupLink: {
    fontFamily: "SF Pro",
    fontWeight: "500",
    fontSize: 16,
    lineHeight: 16,
    letterSpacing: 0.16,
    color: Colors.primary,
    height:20,
    paddingLeft:4
  },
});

export default styles;
