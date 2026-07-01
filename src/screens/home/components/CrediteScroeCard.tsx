import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import Svg, { Path } from "react-native-svg";
import { Colors } from "../../../theme";

const CreditScoreCard = () => {
  const MIN = 400;
  const MAX = 850;
  const score = 704;

  const gapAngle = 4;
  const STK_WIDTH = 7;

  const radius = 120;
  const circumference = Math.PI * radius;

  const milestones = [0, 0.4, 0.65, 0.85, 1.0];
  const segmentColors = ["#FF4D4F", "#FF9A2F", "#FFE600", "#B6F21C"];

  const progress = (score - MIN) / (MAX - MIN);
  const currentFilledLength = circumference * progress;

  const totalGapsLength = (gapAngle / 180) * circumference * 3;
  const usableLength = circumference - totalGapsLength;

  return (
    <View style={styles.card}>
      <View style={styles.gaugeContainer}>
        <Svg width={320} height={190} viewBox="0 0 320 190">
          {segmentColors.map((color, index) => {
            const startPct = milestones[index];
            const endPct = milestones[index + 1];

            const segmentAllocatedLength = (endPct - startPct) * usableLength;

            const gapOffset = index * ((gapAngle / 180) * circumference);
            const startOffset = startPct * usableLength + gapOffset;

            return (
              <React.Fragment key={index}>
                <Path
                  d="M40 160 A120 120 0 0 1 280 160"
                  stroke="#E5E7EB"
                  strokeWidth={STK_WIDTH}
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={`${segmentAllocatedLength} ${circumference - segmentAllocatedLength}`}
                  strokeDashoffset={-startOffset}
                />

                {currentFilledLength > startOffset &&
                  (() => {
                    const absoluteSegmentEnd =
                      startOffset + segmentAllocatedLength;
                    let strokeLength = segmentAllocatedLength;

                    if (currentFilledLength < absoluteSegmentEnd) {
                      strokeLength = currentFilledLength - startOffset;
                    }

                    strokeLength = Math.max(0.1, strokeLength);

                    return (
                      <Path
                        d="M40 160 A120 120 0 0 1 280 160"
                        stroke={color}
                        strokeWidth={STK_WIDTH}
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${strokeLength} ${circumference - strokeLength}`}
                        strokeDashoffset={-startOffset}
                      />
                    );
                  })()}
              </React.Fragment>
            );
          })}
        </Svg>

        <View style={styles.centerContent}>
          <Text style={styles.good}>Good</Text>
          <Text style={styles.score}>{score}</Text>
          <Text style={styles.plus}>+6pts</Text>
        </View>
      </View>

      <View style={styles.bottom}>
        <Text style={styles.limit}>{MIN}</Text>

        <View style={styles.updateContainer}>
          <Image
            source={require("../../../assets/images/icons/calender.png")}
            style={styles.calendarIcon}
          />
          <Text style={styles.updateText}>update on 02 Oct 2024</Text>
        </View>

        <Text style={styles.limit}>{MAX}</Text>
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
    color: Colors.textSecondary,
  },
  score: {
    fontFamily: "DM Sans",
    fontWeight: "700",
    fontSize: 48,
    color: Colors.textPrimary,
  },
  plus: {
    fontFamily: "DM Sans",
    fontWeight: "400",
    fontSize: 14,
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
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
