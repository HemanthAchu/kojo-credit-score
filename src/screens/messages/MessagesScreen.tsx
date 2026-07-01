import React from "react";
import {
  View,
  SectionList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Text,
} from "react-native";

import SearchBar from "./components/SearchBar";
import MessageCard from "./components/MessageCard";
import MessageHeader from "./components/MeassageHeader";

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
    ],
  },
  {
    title: "12/10/24",
    data: [
      {
        id: "3",
        name: "Nova Finance Group",
        message:
          "Your payment went through! We've sent a receipt to your email.",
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

      {/* FULL WHITE CARD (SEARCH + LIST) */}
      <View style={styles.cardContainer}>
        {/* SEARCH */}
        <View style={styles.searchBox}>
          <SearchBar />
        </View>

        {/* LIST */}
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

      {/* FLOAT BUTTON */}
      <TouchableOpacity style={styles.chatButton}>
        <Text style={styles.chatButtonText}>Start a new chat</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default MessageScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E2EAFE",

    paddingTop: 50,
  },

  /* FULL CARD */
  cardContainer: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    marginTop: 10,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    paddingHorizontal: 12,
    paddingTop: 10,
  },

  /* SEARCH AREA */
  searchBox: {
    marginBottom: 10,
  },

  /* LIST */
  listContent: {
    paddingBottom: 100,
  },

  /* SECTION HEADER */
  sectionHeader: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },

  rightText: {
    fontSize: 12,
    color: "#9CA3AF",
    fontWeight: "500",
  },

  /* BUTTON */
  chatButton: {
    position: "absolute",

    left: 16,
    right: 16,

    bottom: 95,

    height: 54,
    backgroundColor: "#4A6CF7",

    borderRadius: 14,

    justifyContent: "center",
    alignItems: "center",

    // Android shadow
    elevation: 10,

    // iOS shadow
    shadowColor: "#4A6CF7",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 6,
    },
  },

  chatButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
