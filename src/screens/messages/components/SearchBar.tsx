import React from "react";
import { View, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../../theme";

const SearchBar = () => {
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search Your messages"
        placeholderTextColor={Colors.placeholderTextColor}
        style={styles.input}
      />

      <TouchableOpacity>
        <Ionicons
          name="search-outline"
          size={20}
          color={Colors.textSecondary}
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
    backgroundColor: Colors.white,
    borderRadius: 26,
    paddingHorizontal: 15,

    height: 54,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },

  searchIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 13,
    color: Colors.black,
  },
});
