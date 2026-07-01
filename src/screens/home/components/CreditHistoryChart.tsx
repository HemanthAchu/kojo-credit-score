import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { Colors } from "../../../theme";

const screenWidth = Dimensions.get("window").width;

const CreditHistoryChart = () => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const yAxisValues = ["850", "800", "750", "700", "650"];
  const cardPadding = 16;
  const yAxisWidth = 35;
  const chartWidth = screenWidth - (cardPadding * 2) - yAxisWidth;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Credit Score History</Text>

      <View style={styles.card}>
        <View style={styles.mainLayoutRow}>
          
          {/* 1. CUSTOM LEFT Y-AXIS NUMBERS */}
          <View style={styles.yAxisContainer}>
            {yAxisValues.map((val, idx) => (
              <Text key={idx} style={styles.axisText}>{val}</Text>
            ))}
          </View>

          {/* 2. THE CHART CONTAINER */}
          <View style={styles.chartWrapper}>
            <LineChart
              data={{
                labels: ["", "", "", "", "", ""], 
                datasets: [
                  {
                    data: [660, 700, 690, 715, 675, 710, 705, 695, 755, 725, 735, 730],
                    color: () => Colors.primary,
                    strokeWidth: 3,
                  },
                  {
    
                    data: [650, 850], 
                    color: () => "transparent", 
                    withDots: false, 
                  }
                ],
              }}
              width={chartWidth + 30} 
              height={180}
              fromZero={false}
              segments={4}
              withDots={false}
              withShadow={false}
              withInnerLines={true}
              withOuterLines={false}
              withVerticalLines={false}
              withHorizontalLines={true}
              // withLabels={false} 
              bezier
              chartConfig={{
                backgroundGradientFrom: Colors.white,
                backgroundGradientTo: Colors.white,
                decimalPlaces: 0,
                color: () =>Colors.primary,
                propsForBackgroundLines: {
                  stroke: "#F1F5F9",
                  strokeWidth: 1,
                },
              }}
              style={styles.chartStyle}
            />
          </View>
        </View>
        <View style={styles.xAxisContainer}>
          {months.map((month, idx) => (
            <Text key={idx} style={styles.axisText}>{month}</Text>
          ))}
        </View>
      </View>
    </View>
  );
};

export default CreditHistoryChart;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    marginBottom: 20,
    paddingHorizontal: 12,
  },
  title: {
    fontFamily: "Noto Sans",
    fontWeight: "700",
    fontSize: 16,
    lineHeight: 24,
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 16,
    overflow: "hidden",
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  mainLayoutRow: {
    flexDirection: "row",
    alignItems: "stretch",
    height: 165,
  },
  yAxisContainer: {
    width: 35,
    justifyContent: "space-between",
    paddingVertical: 6, 
    zIndex: 10,
  },
  chartWrapper: {
    flex: 1,
    marginLeft: -10, 
    overflow: "hidden",
  },
  chartStyle: {
    paddingRight: 0,
    paddingLeft: 0,
  },
  xAxisContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingLeft: 42, 
    paddingRight: 10,
    marginTop: 8,
  },
  axisText: {
    fontSize: 12,
    fontFamily: "DM Sans",
    color: "#94A3B8",
  },
});