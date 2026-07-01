import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ProfileCardProps {
  name: string;
  image: any;
}

const ProfileCard = ({ name, image }: ProfileCardProps) => {
  return (
    <View style={styles.card}>
      {/* Avatar */}
      <View style={styles.avatarWrapper}>
        <Image source={image} style={styles.avatar} />

        <TouchableOpacity style={styles.cameraButton}>
          <Ionicons name="camera" size={16} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Name */}
      <Text style={styles.name}>{name}</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Manage your personal information
      </Text>
    </View>
  );
};

export default ProfileCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingVertical: 28,
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },

  avatarWrapper: {
    position: "relative",
    marginBottom: 16,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 4,
    borderColor: "#4A6CF7",
  },

  cameraButton: {
    position: "absolute",
    right: 2,
    bottom: 2,

    width: 34,
    height: 34,
    borderRadius: 17,

    backgroundColor: "#4A6CF7",
    justifyContent: "center",
    alignItems: "center",

    borderWidth: 3,
    borderColor: "#FFFFFF",
  },

  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#6B7280",
  },
});