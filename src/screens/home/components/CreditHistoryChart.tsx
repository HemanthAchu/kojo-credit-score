import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

const CreditHistoryChart = () => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Credit Score History</Text>

      <LineChart
        data={{
          labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
          datasets: [
            {
              // Up & Down values like the reference
              data: [660, 700, 675, 710, 670, 710, 675, 750, 730],
              color: () => "#3B82F6",
              strokeWidth: 3,
            },
          ],
        }}
        width={screenWidth - 55}
        height={240}
        yAxisInterval={1}
        withDots={false}
        withShadow={false}
        withInnerLines={true}
        withOuterLines={false}
        withVerticalLines={false}
        withHorizontalLines={true}
        bezier
        fromZero={false}
        yLabelsOffset={10}
        segments={4}
        chartConfig={{
          backgroundGradientFrom: "#fff",
          backgroundGradientTo: "#fff",

          decimalPlaces: 0,

          color: () => "#3B82F6",

          labelColor: () => "#9CA3AF",

          propsForBackgroundLines: {
            stroke: "#F1F5F9",
            strokeWidth: 1,
          },

          propsForLabels: {
            fontSize: 11,
          },
        }}
        style={{
          borderRadius: 16,
        }}
      />
    </View>
  );
};

export default CreditHistoryChart;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    marginTop: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 12,
  },
});