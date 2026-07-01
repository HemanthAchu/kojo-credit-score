import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../../theme";

const MessageHeader = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.iconButton}>
        <Ionicons name="chevron-back" size={24} color={Colors.black} />
      </TouchableOpacity>
      <Text style={styles.title}>Messages</Text>
      <TouchableOpacity style={styles.iconButton}>
        <Ionicons name="chevron-forward" size={24} color={Colors.black} />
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
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",

    shadowColor: Colors.black,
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
    fontWeight: "700",
    fontSize: 23,
    lineHeight: 24,
    letterSpacing: 0.24,
    color: Colors.black,
    marginHorizontal: 12,
    paddingLeft: 15,
  },
});
