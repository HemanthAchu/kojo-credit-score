import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Colors } from "../../../theme";

interface MessageItem {
  id: string;
  name: string;
  message: string;
  time: string;
  status: string;
  image: any;
}

interface Props {
  item: MessageItem;
}

const MessageCard = ({ item }: Props) => {
  return (
    <TouchableOpacity activeOpacity={0.8} style={styles.card}>
      {/* Avatar */}
      <Image source={item.image} style={styles.avatar} />

      {/* Message Content */}
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text numberOfLines={1} style={styles.name}>
            {item.name}
          </Text>

          <View
            style={[
              styles.statusDot,
              {
                backgroundColor: item.status,
              },
            ]}
          />
        </View>

        <Text numberOfLines={2} style={styles.message}>
          {item.message}
        </Text>

        <View style={styles.timeRow}>
          <Text style={styles.time}>{item.time}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default MessageCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: Colors.white,
    borderRadius: 18,
    padding: 14,
    marginBottom: 9,
    borderWidth: 1,
    borderColor:Colors.border,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 22,
    resizeMode: "cover",
  },

  content: {
    flex: 1,
    justifyContent: "space-between",
    marginLeft: 12,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    flex: 1,
    fontFamily: "SF Pro",
    fontWeight: "400",
    fontSize: 16,
    lineHeight: 16,
    letterSpacing: 0.16,
    color: Colors.textPrimary,
    marginRight: 8,
    marginBottom:3
  },

  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  message: {
    fontFamily: "SF Pro",
    fontWeight: "400",
    fontSize: 12,
    lineHeight: 13,
    letterSpacing: 0,
    textAlign: "justify",
    color: Colors.textSecondary,
    marginTop: 6,
  },
  timeRow: {
    width: "100%",
    alignItems: "flex-end",
  },

  time: {
    marginTop: 10,
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: "500",
  },
});
