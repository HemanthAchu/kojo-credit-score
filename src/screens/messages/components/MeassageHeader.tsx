import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const MessageHeader = () => {
  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.iconButton}>
        <Ionicons
          name="chevron-back"
          size={24}
          color="#111827"
        />
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.title}>Messages</Text>

      {/* Forward Button */}
      <TouchableOpacity style={styles.iconButton}>
        <Ionicons
          name="chevron-forward"
          size={24}
          color="#111827"
        />
      </TouchableOpacity>
    </View>
  );
};

export default MessageHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 20,
    marginTop: 10,
  },

  iconButton: {
    width: 41,
    height: 41,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  title: {
    flex: 1,
    textAlign: "left",
    fontFamily: "SF Pro",
    fontWeight: "700", // Figma 590 ≈ 600
    fontSize: 23,
    lineHeight: 24,
    letterSpacing: 0.24,
    color: "#111827",
    marginHorizontal: 12,
    paddingLeft:15
  },
});