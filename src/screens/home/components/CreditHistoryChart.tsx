import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

const CreditHistoryChart = () => {
  return (
    <View style={styles.container}>
      {/* Title Outside */}
      <Text style={styles.title}>Credit Score History</Text>

      {/* Card */}
      <View style={styles.card}>
        <LineChart
          data={{
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [
              {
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
          withInnerLines
          withOuterLines={false}
          withVerticalLines={false}
          withHorizontalLines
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
    </View>
  );
};

export default CreditHistoryChart;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    marginBottom: 20,
    marginHorizontal: 4,
  },

  title: {
    fontFamily: "Noto Sans",
    fontWeight: "700",
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0,
    color: "#111827",
    marginBottom: 12,
    marginLeft: 4,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
});
