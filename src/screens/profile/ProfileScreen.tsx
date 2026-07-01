import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
  Text,
} from "react-native";

import ProfileHeader from "./components/ProfileHeader";

import InfoItem from "./components/InfoItem";
import SecurityItem from "./components/SecurityItem";
import ProfileCard from "./components/ProfileCard";

const ProfileScreen = () => {
  const [faceIdEnabled, setFaceIdEnabled] = useState(false);
  const [fingerEnabled, setFingerEnabled] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ProfileHeader />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <ProfileCard
          name="Sarah Joe"
          image={require("../../assets/images/avatar/profile.png")}
        />

        <View style={styles.card}>
          <InfoItem
            icon="mail-outline"
            title="Email"
            value="sample@example.com"
          />

          <InfoItem
            icon="call-outline"
            title="Phone"
            value="(988) 000 - 8888"
          />

          <InfoItem
            icon="calendar-outline"
            title="DOB"
            value="sample@example.com"
            isLast
          />
        </View>

        <Text style={styles.sectionTitle}>Security</Text>

        <View style={styles.card}>
          <SecurityItem
            icon="scan-circle-outline"
            title="Face ID"
            subtitle="Use Face ID to unlock the app"
            value={faceIdEnabled}
            onValueChange={setFaceIdEnabled}
          />

          <SecurityItem
            icon="finger-print-outline"
            title="Fingerprint"
            subtitle="Use Fingerprint to unlock the app"
            value={fingerEnabled}
            onValueChange={setFingerEnabled}
          />
        </View>

        <Text style={styles.sectionTitle}>Appearance</Text>

      

   
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F8FC",
  },

  content: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 16,
    marginTop: 12,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },

  sectionTitle: {
    marginTop: 22,
    marginBottom: 8,
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginLeft: 4,
  },
});