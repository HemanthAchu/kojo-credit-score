import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Colors } from "../../../theme";

interface ProfileCardProps {
  name: string;
  image: any;
}

const ProfileCard = ({ name, image }: ProfileCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.avatarWrapper}>
        <Image source={image} style={styles.avatar} />
      </View>

      <Text style={styles.name}>{name}</Text>
    </View>
  );
};

export default ProfileCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: 24,
    paddingVertical: 28,
    alignItems: "center",
  },

  avatarWrapper: {
    position: "relative",
    marginBottom: 8,
  },

  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: Colors.primary,
  },

  name: {
    fontSize: 22,
    fontWeight: "700",
    color: Colors.textPrimary,
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
