import React from "react";
import {
  View,
  Text,
  Image,

  StyleSheet,
} from "react-native";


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
      </View>

      {/* Name */}
      <Text style={styles.name}>{name}</Text>

      {/* Subtitle */}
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
    borderColor: "#4A6CF7",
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