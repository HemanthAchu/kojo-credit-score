import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import CustomSwitch from "../../../components/ui/CustomSwitch/CustomSwitch";

interface SecurityItemProps {
  icon: any; // 👈 image source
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
}: SecurityItemProps) => {
  return (
    <View style={styles.container}>
      {/* Left Image Icon */}
      <View style={styles.iconContainer}>
        <Image source={icon} style={styles.icon} />
      </View>

      {/* Text Content */}
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>

      {/* Custom Switch */}
      <View style={{ transform: [{ scaleX: 1.4 }, { scaleY: 1.4 }] }}>
        <CustomSwitch value={value} onValueChange={onValueChange} />
      </View>
    </View>
  );
};

export default SecurityItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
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

  icon: {
    width: 20,
    height: 20,
    resizeMode: "contain",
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