import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import CreditHistoryChart from "./components/CreditHistoryChart";
import QuickActions from "./components/QuickActons";
import CreditScoreCard from "./components/CrediteScroeCard";

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hi, Sarah</Text>
            <Text style={styles.subText}>
              Your credit is in excellent shape!
            </Text>
          </View>

          <TouchableOpacity style={styles.iconBtn}>
            <Image
              source={require("../../assets/images/icons/bell.png")}
              style={styles.bellIcon}
            />
          </TouchableOpacity>
        </View>

        <CreditScoreCard />

        <QuickActions />

        <CreditHistoryChart />
      </ScrollView>
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E2EAFE",
    paddingHorizontal: 12,
    paddingTop: 50,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingHorizontal: 4,
  },

  greeting: {
    fontFamily: "Inter",
    fontWeight: "700",
    fontSize: 22,
    lineHeight: 22,
    letterSpacing: 0,
    color: "#111827",
  },

  subText: {
    fontFamily: "SF Pro",
    fontWeight: "400",
    fontSize: 16,
    lineHeight: 16,
    letterSpacing: 0,
    color: "#6B7280",
    marginTop: 4,
  },

  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 4,
  },
  bellIcon: {
    width: 22,
    height: 22,
    resizeMode: "contain",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 95,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#4A6CF7",
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,
    shadowColor: "#4A6CF7",
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },
});
