import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";

const actions = [
  {
    id: 1,
    name: "Pay\nMoney",
    image: require("../../../assets/images/icons/pay.png"),
  },
  {
    id: 2,
    name: "Loan\nRequest",
    image: require("../../../assets/images/icons/loan.png"),
  },
  {
    id: 3,
    name: "Chat\nSupport",
    image: require("../../../assets/images/icons/chat.png"),
  },
  {
    id: 4,
    name: "Finance\nHub",
    image: require("../../../assets/images/icons/finance.png"),
  },
];

const QuickActions = () => {
  return (
    <View style={styles.card}>
      <View style={styles.actionsRow}>
        {actions.map((item) => (
          <TouchableOpacity key={item.id} style={styles.actionItem}>
            <Image source={item.image} style={styles.actionImage} />
            <Text style={styles.actionText}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default QuickActions;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 12,
    marginBottom: 18,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },

  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  actionItem: {
    flex: 1,
    alignItems: "center",
  },

  actionImage: {
    width: 32,
    height: 32,
    resizeMode: "contain",
    marginBottom: 8,
  },

  actionText: {
    textAlign: "center",
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
    lineHeight: 14,
  },
});