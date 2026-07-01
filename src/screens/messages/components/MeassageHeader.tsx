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
          size={22}
          color="#111827"
        />
      </TouchableOpacity>

      {/* Title */}
      <Text style={styles.title}>Messages</Text>

      {/* Next Button */}
      <TouchableOpacity style={styles.iconButton}>
        <Ionicons
          name="chevron-forward"
          size={22}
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
    justifyContent: "space-between",
    marginBottom: 20,
        paddingHorizontal: 16,
  },

  iconButton: {
    width: 42,
    height: 42,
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
    textAlign: "center",
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
    marginHorizontal: 12,
  },
});