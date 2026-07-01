import React, { useState } from "react";
import { View, TouchableOpacity, Animated, StyleSheet } from "react-native";

const CustomSwitch = ({ value, onValueChange }: any) => {
  const [anim] = useState(new Animated.Value(value ? 1 : 0));

  const toggleSwitch = () => {
    const newValue = !value;
    onValueChange(newValue);

    Animated.timing(anim, {
      toValue: newValue ? 1 : 0,
      duration: 180,
      useNativeDriver: false,
    }).start();
  };

  const translateX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 18],
  });

  return (
    <TouchableOpacity onPress={toggleSwitch} activeOpacity={0.8}>
      <View style={[styles.track, value && styles.trackActive]}>
        <Animated.View
          style={[
            styles.thumb,
            { transform: [{ translateX }] },
          ]}
        />
      </View>
    </TouchableOpacity>
  );
};

export default CustomSwitch;

const styles = StyleSheet.create({
  track: {
    width: 48,        // 👍 medium size
    height: 25,
    borderRadius: 14,
    backgroundColor: "#E5E7EB",
    justifyContent: "center",
    paddingHorizontal: 2,
  },

  trackActive: {
    backgroundColor: "#4A6CF7",
  },

  thumb: {
    width: 23,        // 👍 balanced thumb
    height: 23,
    borderRadius: 11,
    backgroundColor: "#fff",
    position: "absolute",
  },
});