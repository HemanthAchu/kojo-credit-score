import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/home/HomeScreen";
import MessagesScreen from "../screens/messages/MessagesScreen";
import ProfileScreen from "../screens/profile/ProfileScreen";
// test screen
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
              {isProfile ? (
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
              ) : (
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
              )}

              {focused && <Text style={styles.label}>{route.name}</Text>}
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
    height: 78,
    borderTopWidth: 0,
    backgroundColor: Colors.white,
    elevation: 10,
    paddingTop: 8,
    paddingBottom: 8,
    borderRadius: 55,
  },

  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 60,
  },

  icon: {
    width: 24,
    height: 24,
  },

  profileOuter: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "transparent",
  },

  profileOuterActive: {
    borderColor: Colors.primary,
    marginTop: 20,
  },

  profileIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },

  label: {
    width: 60,
    textAlign: "center",
    marginTop: 3,
    fontSize: 11,
    fontWeight: "600",
    color: Colors.primary,
  },
});
