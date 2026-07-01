import React, { useState } from "react";
import { SafeAreaView, ScrollView, View, Text } from "react-native";
import ProfileHeader from "./components/ProfileHeader";
import InfoItem from "./components/InfoItem";
import SecurityItem from "./components/SecurityItem";
import ProfileCard from "./components/ProfileCard";
import styles from "./styles";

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
          {/* update been later */}
          <Text style={styles.sectionTitle}>Appearance</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
