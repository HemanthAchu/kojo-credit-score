import { StyleSheet } from "react-native";
import Colors from "../../theme/colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  imageContainer: {
    flex: 0.96,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 50,
  },

  image: {
    width: "200%",
    height: "100%",
  },
  bottomContainer: {
    flex: 0.27,
    paddingHorizontal: 18,
    justifyContent: "space-between",
    transform: [{ translateY: -50 }],
  },

  title: {
    fontSize: 33,
    fontWeight: "300",
    lineHeight: 42,
    letterSpacing: 0,
    fontFamily: "SF Pro Display",
    color: Colors.textPrimary,
    marginBottom: 14,
  },

  description: {
    fontSize: 17,
    fontWeight: "300",
    lineHeight: 20,
    letterSpacing: 0,
    color: Colors.black,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 30,
  },

  nextBorder: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 3,
    borderColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  nextButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 4,
    borderColor: Colors.white,
  },
});

export default styles;
