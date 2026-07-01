import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import CreditHistoryChart from "./components/CreditHistoryChart";
import QuickActions from "./components/QuickActons";
import CreditScoreCard from "./components/CrediteScroeCard";
import styles from "./style";
import { Colors } from "../../theme";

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
        <Ionicons name="add" size={30} color={Colors.white} />
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;
