import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import Svg, {
  Path,
  Circle,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg";

const CreditScoreCard = () => {
  return (
    <View style={styles.card}>
      <View style={styles.gaugeContainer}>
        <Svg width={320} height={190} viewBox="0 0 320 190">
          <Defs>
            <LinearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <Stop offset="0%" stopColor="#FF4D4F" />
              <Stop offset="35%" stopColor="#FF9F1C" />
              <Stop offset="65%" stopColor="#E8F000" />
              <Stop offset="100%" stopColor="#8BE000" />
            </LinearGradient>
          </Defs>

          {/* Grey background */}
          <Path
            d="M40 160 A120 120 0 0 1 280 160"
            stroke="#E5E7EB"
            strokeWidth={7}
            fill="none"
            strokeLinecap="round"
          />

          {/* Gradient progress */}
          <Path
            d="M40 160 A120 120 0 0 1 238 66"
            stroke="url(#gradient)"
            strokeWidth={7}
            fill="none"
            strokeLinecap="round"
          />

          {/* Pointer */}
          <Circle
            cx="238"
            cy="66"
            r="7"
            fill="#fff"
            stroke="#7ED321"
            strokeWidth={4}
          />
        </Svg>

        <View style={styles.centerContent}>
          <Text style={styles.good}>Good</Text>

          <Text style={styles.score}>704</Text>

          <Text style={styles.plus}>+6pts</Text>
        </View>
      </View>

      <View style={styles.bottom}>
        <Text style={styles.limit}>400</Text>

        <View style={styles.updateContainer}>
          <Image
            source={require("../../../assets/images/icons/calender.png")}
            style={styles.calendarIcon}
          />
          <Text style={styles.updateText}>Updated on 02 Oct 2024</Text>
        </View>

        <Text style={styles.limit}>850</Text>
      </View>
    </View>
  );
};

export default CreditScoreCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 22,
    paddingBottom: 10,
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  gaugeContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  updateContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  calendarIcon: {
    width: 16,
    height: 16,
    resizeMode: "contain",
    marginRight: 6,
  },

  updateText: {
    fontSize: 13,
    color: "#9CA3AF",
  },
  centerContent: {
    position: "absolute",
    top: 48,
    alignItems: "center",
  },

  good: {
    color: "#6B7280",
    fontSize: 17,
    fontWeight: "500",
  },

  score: {
    marginTop: 5,
    fontSize: 54,
    fontWeight: "800",
    color: "#232340",
  },

  plus: {
    marginTop: 6,
    color: "#22C55E",
    fontSize: 16,
    fontWeight: "700",
  },

  bottom: {
    marginTop: -12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  limit: {
    fontSize: 18,
    color: "#444",
    fontWeight: "500",
  },

  update: {
    color: "#9CA3AF",
    fontSize: 13,
  },
});
