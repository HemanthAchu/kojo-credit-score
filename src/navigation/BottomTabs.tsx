import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/home/HomeScreen";
import MessagesScreen from "../screens/messages/MessagesScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";
import HistoryScreen from "../screens/messages/MessagesScreen";
import WalletScreen from "../screens/messages/MessagesScreen";

const Tab = createBottomTabNavigator();

const icons = {
  Home: require("../assets/images/bottomTab/home.png"),
  Messages: require("../assets/images/bottomTab/message.png"),
  History: require("../assets/images/bottomTab/history.png"),
  Wallet: require("../assets/images/bottomTab/wallet.png"),
  Profile: require("../assets/images/avatar/profile.png"),
};

const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,

        tabBarStyle: styles.tabBar,

        tabBarIcon: ({ focused }) => {
          const isProfile = route.name === "Profile";

          return (
            <View style={styles.iconContainer}>
              <Image
                source={icons[route.name as keyof typeof icons]}
                resizeMode="contain"
                style={[
                  isProfile ? styles.profileIcon : styles.icon,
                  isProfile
                    ? focused && styles.activeProfile
                    : {
                        tintColor: focused ? "#4A6CF7" : "#8E8E93",
                      },
                ]}
              />

              {focused && (
                <Text style={styles.label}>
                  {route.name}
                </Text>
              )}
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />

      <Tab.Screen
        name="Messages"
        component={MessagesScreen}
      />

      <Tab.Screen
        name="History"
        component={HistoryScreen}
      />

      <Tab.Screen
        name="Wallet"
        component={WalletScreen}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Tab.Navigator>
  );
};

export default BottomTabs;

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    height: 78,
    borderTopWidth: 0,
    backgroundColor: "#FFFFFF",
    elevation: 10,

    paddingTop: 8,
    paddingBottom: 8,

    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },

  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
  },

  icon: {
    width: 24,
    height: 24,
  },

  profileIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },

  activeProfile: {
    borderWidth: 3,
    borderColor: "#4A6CF7",
  },

  label: {
    width:60,
    textAlign:"center",
    marginTop: 3,
    fontSize: 11,
    fontWeight: "600",
    color: "#4A6CF7",
  },
});