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
marginTop:50,
  },

  image: {
    width: "200%",
    height: "100%",
  },

//   bottomContainer: {
//     flex: 0.32,
//     paddingHorizontal: 24,
//     justifyContent: "center",
//     position: "relative",
//      transform: [{ translateY: -80 }],
//   },

//   title: {
//     fontSize: 34,
//     fontWeight: "300",
//     color: "#111",
//   },

//   description: {
//     marginTop: 12,
//     fontSize: 16,
//     color: "#666",
//     lineHeight: 24,
//     width: "82%",
//   },

//   nextButton: {
//     position: "absolute",
//     right: 24,
//     bottom: 28,

//     width: 64,
//     height: 64,
//     borderRadius: 32,

//     backgroundColor: "#4A6CF7",

//     justifyContent: "center",
//     alignItems: "center",

//     borderWidth: 3,
//     borderColor: "#BFD1FF",
//   },
  bottomContainer: {
  flex: 0.32,
  paddingHorizontal: 24,
  justifyContent: "space-between",
  transform: [{ translateY: -80 }],
},

title: {
  fontSize: 36,
  fontWeight: "300", // Closest to 274
  lineHeight: 42,
  letterSpacing: 0,
  fontFamily: "SF Pro Display", // iOS only, if installed
  color: "#111",
  
},

description: {
  marginTop: 12,
  fontSize: 16,
  color: "#666",
  lineHeight: 24,
  width: "100%", // Full width
},

footer: {
  flexDirection: "row",
  justifyContent: "flex-end",
  marginTop: 30,
  
},

nextButton: {
  width: 64,
  height: 64,
  borderRadius: 32,
  backgroundColor: "#4A6CF7",
  justifyContent: "center",
  alignItems: "center",
  borderWidth: 3,
  borderColor: "#BFD1FF",
  
},
  
});

export default styles;
