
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
    title: "Today",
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
        status: "#C7C7CC",
        image: require("../../assets/images/avatar/avatar3.jpg"),
      },
    ],
  },
  {
    title: "12/10/24",
    data: [
      {
        id: "4",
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

      <SearchBar />

      <SectionList
        sections={messageSections}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.listContent}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionTitle}>{title}</Text>
        )}
        renderItem={({ item }) => <MessageCard item={item} />}
      />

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
    backgroundColor: "#F6F8FC",
    paddingHorizontal: 16,
    paddingTop: 50,
  },

  listContent: {
    paddingBottom: 100,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginTop: 20,
    marginBottom: 10,
  },

  chatButton: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 20,
    height: 54,
    backgroundColor: "#4A6CF7",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },

  chatButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});