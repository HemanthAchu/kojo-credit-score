import React from "react";
import { View, Text, StyleSheet, Switch } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface SecurityItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  isLast?: boolean;
}

const SecurityItem = ({
  icon,
  title,
  subtitle,
  value,
  onValueChange,
  isLast = false,
}: SecurityItemProps) => {
  return (
    <View
      style={[
        styles.container,
        !isLast && styles.borderBottom,
      ]}
    >
      {/* Left Icon */}
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={20}
          color="#4A6CF7"
        />
      </View>

      {/* Text Content */}
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>
          {subtitle}
        </Text>
      </View>

      {/* Switch */}
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: "#E5E7EB",
          true: "#4A6CF7",
        }}
        thumbColor="#FFFFFF"
        ios_backgroundColor="#E5E7EB"
      />
    </View>
  );
};

export default SecurityItem;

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
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#EEF4FF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  content: {
    flex: 1,
    paddingRight: 10,
  },

  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },

  subtitle: {
    marginTop: 4,
    fontSize: 12,
    color: "#9CA3AF",
    lineHeight: 18,
  },
});