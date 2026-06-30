import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  inner: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    width: 280,
    height: 140,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#4A6CF7",
    marginTop: 8,
    textAlign: "center",

    transform: [{ translateY: -37 }],
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    elevation: 5,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
  desc: {
    color: "#666",
    marginBottom: 15,
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F5FF",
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
    color: "#4A6CF7",
    marginTop: 10,
  },

  button: {
    backgroundColor: "#4A6CF7",
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  signup: {
    textAlign: "center",
    color: "#666",
  },
  rowInput: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  countryBox: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginRight: 10,
  },

  inputFlex: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 10,
  },

  label: {
    marginTop: 10,
    marginBottom: 5,
    fontSize: 13,
    color: "#333",
    fontWeight: "500",
  },

  biometricRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 15,
  },

  biometricText: {
    flex: 1,
    marginLeft: 10,
  },

  keepRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
    alignItems: "center",
  },
});

export default styles;
