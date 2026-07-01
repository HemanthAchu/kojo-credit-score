import React, { useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, View, Text } from "react-native";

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
        {/* SINGLE WHITE CONTAINER */}
        <View style={styles.sheet}>
          <ProfileCard
            name="Sarah Joe"
            image={require("../../assets/images/avatar/profile.png")}
          />

          <View style={styles.card}>
            <InfoItem
              icon={require("../../assets/images/icons/messageicon.png")}
              title="Email"
              value="sample@example.com"
            />

            <InfoItem
              icon={require("../../assets/images/icons/phone.png")}
              title="Phone"
              value="(988) 000 - 8888"
            />

            <InfoItem
              icon={require("../../assets/images/icons/messageicon.png")}
              title="DOB"
              value="sample@example.com"
              isLast
            />
          </View>

          <Text style={styles.sectionTitle}>Security</Text>

          <View style={styles.card}>
            <SecurityItem
              icon={require("../../assets/images/icons/face.png")}
              title="Face ID"
              subtitle="Use Face ID to unlock the app"
              value={faceIdEnabled}
              onValueChange={setFaceIdEnabled}
            />

            <SecurityItem
              icon={require("../../assets/images/icons/fingerprint.png")}
              title="Fingerprint"
              subtitle="Use Fingerprint to unlock the app"
              value={fingerEnabled}
              onValueChange={setFingerEnabled}
            />
          </View>

          <Text style={styles.sectionTitle}>Appearance</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E2EAFE",
  },

  content: {
    paddingBottom: 30,
  },

  sheet: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 30,
    marginTop: 10,
  },

  card: {
    borderRadius: 16,
    paddingHorizontal: 16,
    marginTop: 2,
  },

  sectionTitle: {
    marginTop: 8,
    marginBottom: 8,
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginLeft: 4,
  },
});
