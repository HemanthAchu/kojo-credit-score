import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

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
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 14,
  },

  content: {
    flex: 1,
    justifyContent: "space-between",
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginRight: 8,
  },

  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  message: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 20,
    marginTop: 6,
  },

//   time: {
//     marginTop: 10,
//     fontSize: 12,
//     color: "#9CA3AF",
//     fontWeight: "500",
//     width:"100%",
//     borderWidth:2,
//     display:"flex",
//     justifyContent:"flex-end"
//   },
  timeRow: {
  width: "100%",
  alignItems: "flex-end",
},

time: {
  marginTop: 10,
  fontSize: 12,
  color: "#9CA3AF",
  fontWeight: "500",
}
});