import React from "react";
import { View, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const SearchBar = () => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search Your messages"
        placeholderTextColor="#B8BCC8"
        style={styles.input}
      />

      <TouchableOpacity>
        <Ionicons
          name="search-outline"
          size={20}
          color="#B8BCC8"
          style={styles.searchIcon}
        />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    paddingHorizontal: 15,

    height: 54,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#6B72801A",
  },

  searchIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 13,
    color: "#111827",
  },
});
