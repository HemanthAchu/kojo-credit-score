import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface InfoItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value: string;
  isLast?: boolean;
}

const InfoItem = ({
  icon,
  title,
  value,
  isLast = false,
}: InfoItemProps) => {
  return (
    <View
      style={[
        styles.container,
        !isLast && styles.borderBottom,
      ]}
    >
      {/* Icon */}
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={18}
          color="#4A6CF7"
        />
      </View>

      {/* Text */}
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
    paddingVertical: 16,
  },

  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },

  iconContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#EEF4FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  content: {
    flex: 1,
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 4,
  },

  value: {
    fontSize: 13,
    color: "#9CA3AF",
  },
});