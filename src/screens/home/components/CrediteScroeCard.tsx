import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import Svg, { Path, Defs, LinearGradient, Stop } from "react-native-svg";
import { Colors } from "../../../theme";

const CreditScoreCard = () => {
  return (
    <View style={styles.card}>
      <View style={styles.gaugeContainer}>
        <Svg width={320} height={190} viewBox="0 0 320 190">
          <Defs>
            <LinearGradient
              id="scoreGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <Stop offset="0%" stopColor="#FF4D4F" />
              <Stop offset="30%" stopColor="#FF9A2F" />
              <Stop offset="55%" stopColor="#FFE600" />
              <Stop offset="75%" stopColor="#B6F21C" />
              <Stop offset="100%" stopColor="#B6F21C" />
            </LinearGradient>
          </Defs>

     
          <Path
            d="M40 160 A120 120 0 0 1 280 160"
            stroke="url(#scoreGradient)"
            strokeWidth={7}
            fill="none"
            strokeLinecap="round"
            strokeDasharray="255 122"
          />

      
          <Path
            d="M40 160 A120 120 0 0 1 280 160"
            stroke="#E5E7EB"
            strokeWidth={7}
            fill="none"
            strokeLinecap="round"
            strokeDasharray="122 255"
            strokeDashoffset="-255"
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
          <Text style={styles.updateText}>update on 02 Oct 2024</Text>
        </View>

        <Text style={styles.limit}>850</Text>
      </View>
    </View>
  );
};

export default CreditScoreCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 22,
    paddingHorizontal: 20,

    paddingBottom: 16,
    marginBottom: 20,
    marginHorizontal: 4,
  },

  gaugeContainer: {
    justifyContent: "center",
    alignItems: "center",
  },

  centerContent: {
    position: "absolute",
    top: 72,
    alignItems: "center",
  },

  good: {
    fontFamily: "DM Sans",
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 25,
    letterSpacing: 0,
    textAlign: "center",
    color: Colors.textSecondary,
  },

  score: {
    fontFamily: "DM Sans",
    fontWeight: "700",
    fontSize: 48,
    lineHeight: 48,
    letterSpacing: 0,
    textAlign: "center",
    color: Colors.textPrimary,
  },

  plus: {
    fontFamily: "DM Sans",
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
    textAlign: "center",
    color: Colors.success,
  },
  bottom: {
    marginTop: -8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  limit: {
    fontSize: 18,
    fontWeight: "500",
    color: Colors.black,
    lineHeight: 20,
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
    fontFamily: "DM Sans",
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0,
    textAlign: "center",
    color: Colors.textSecondary,
  },
});
