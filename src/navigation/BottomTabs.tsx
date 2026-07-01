import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/home/HomeScreen";
import MessagesScreen from "../screens/messages/MessagesScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";
// test
import HistoryScreen from "../screens/messages/MessagesScreen";
import WalletScreen from "../screens/messages/MessagesScreen";
import { Colors } from "../theme";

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
              {!isProfile && (
                <>
                  <Image
                    source={icons[route.name as keyof typeof icons]}
                    resizeMode="contain"
                    style={[
                      styles.icon,
                      {
                        tintColor: focused ? Colors.primary : Colors.gray,
                      },
                    ]}
                  />

                  {focused && <Text style={styles.label}>{route.name}</Text>}
                </>
              )}

              {isProfile && (
                <View style={styles.profileWrapper}>
                  <View
                    style={[
                      styles.profileOuter,
                      focused && styles.profileOuterActive,
                    ]}
                  >
                    <Image
                      source={icons.Profile}
                      resizeMode="cover"
                      style={styles.profileIcon}
                    />
                  </View>

                  {focused && !isProfile && (
                    <Text style={styles.label}>{route.name}</Text>
                  )}
                </View>
              )}
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Messages" component={MessagesScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Wallet" component={WalletScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default BottomTabs;

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    left: 10,
    right: 10,
    bottom: 10,
    height: 62,
    backgroundColor: Colors.white,
    borderRadius: 28,
    borderTopWidth: 0,
    elevation: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 12,

    paddingBottom: 10,
    paddingTop: 8,

    flexDirection: "row",
  },

  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 70,
  },

  icon: {
    width: 24,
    height: 24,
  },

  label: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: "600",
    color: Colors.primary,
    textAlign: "center",
  },

  profileWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },

  profileOuter: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
    backgroundColor: "transparent",
  },

  profileOuterActive: {
    borderColor: Colors.primary,
  },

  profileIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
});
