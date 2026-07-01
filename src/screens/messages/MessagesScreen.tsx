import React from "react";
import {
  View,
  SectionList,
  SafeAreaView,
  TouchableOpacity,
  Text,
} from "react-native";

import SearchBar from "./components/SearchBar";
import MessageCard from "./components/MessageCard";
import MessageHeader from "./components/MeassageHeader";
import styles from "./styles";

const messageSections = [
  {
    title: "Today&12/10/24",
    data: [
      {
        id: "1",
        name: "Premium Credit Solutions",
        message:
          "Payment confirmed! Your receipt will arrive in your email shortly.",
        time: "2hr ago",
        status: "#4CD964",
        image: require("../../assets/images/avatar/avatar1.jpg"),
      },
      {
        id: "2",
        name: "Standard Payment Services",
        message:
          "We got your request. It's under review and you'll be notified once approved.",
        time: "2day ago",
        status: "#FF9500",
        image: require("../../assets/images/avatar/avatar2.jpg"),
      },
      {
        id: "3",
        name: "Basic Financial Support",
        message:
          "Payment recorded successfully. A confirmation email and SMS are on the way.",
        time: "2day ago",
        status: "#FF9500",
        image: require("../../assets/images/avatar/avatar3.jpg"),
      },
    ],
  },
  {
    title: "12/10/24",
    data: [
      {
        id: "3",
        name: "Nova Finance Group",
        message: "Your payment went through! We've sent a ",
        time: "1 week ago",
        status: "#4CD964",
        image: require("../../assets/images/avatar/avatar4.jpg"),
      },
    ],
  },
];

const MessageScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <MessageHeader />

      <View style={styles.cardContainer}>
        <View style={styles.searchBox}>
          <SearchBar />
        </View>

        <SectionList
          sections={messageSections}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          stickySectionHeadersEnabled={false}
          contentContainerStyle={styles.listContent}
          renderSectionHeader={({ section: { title } }) => {
            if (!title) return null;

            const parts = title.split("&");

            const left = parts[0];
            const right = parts[1];

            return (
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>{left}</Text>

                {right ? <Text style={styles.rightText}>{right}</Text> : null}
              </View>
            );
          }}
          renderItem={({ item }) => <MessageCard item={item} />}
        />
      </View>

      <TouchableOpacity style={styles.chatButton}>
        <Text style={styles.chatButtonText}>Start a new chat</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default MessageScreen;
