import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Colors } from "../../../theme";

interface InfoItemProps {
  icon: any;
  title: string;
  value: string;
  isLast?: boolean;
}

const InfoItem = ({ icon, title, value }: InfoItemProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Image source={icon} style={styles.icon} />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
};

export default InfoItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
  },

  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.background,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  icon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },

  content: {
    flex: 1,
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.textPrimary,
    marginBottom: 4,
  },

  value: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
});
