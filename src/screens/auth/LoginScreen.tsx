import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Switch,
  ScrollView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useForm, Controller } from "react-hook-form";

import styles from "./styles";
import Button from "../../components/ui/Button/Button";
import FormInput from "../../components/ui/FormInput";
import PhoneInput from "../../components/ui/PhoneInput/PhoneInput";
import CustomSwitch from "../../components/ui/CustomSwitch/CustomSwitch";

type LoginFormData = {
  phone: string;
  firstName: string;
  lastName: string;
  email: string;
};

const LoginScreen = ({ navigation }: any) => {
  const [biometric, setBiometric] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);

  const { control, handleSubmit } = useForm<LoginFormData>({
    defaultValues: {
      phone: "",
      firstName: "",
      lastName: "",
      email: "",
    },
  });

  const onSubmit = (data: LoginFormData) => {
    console.log("Form Data:", {
      ...data,
      biometric,
      keepLoggedIn,
    });

    // API Call
    // navigation.navigate("Home");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.inner}>
        {/* Header */}
        <View style={styles.header}>
          <Image
            source={require("../../assets/images/kojo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.subtitle}>Ally in Debt</Text>
        </View>

        {/* Phone */}
        <PhoneInput<LoginFormData>
          label="Phone Number"
          name="phone"
          control={control}
          placeholder="Enter Your Phone Number"
        />

        {/* First Name */}
        <FormInput
          label="First Name"
          name="firstName"
          control={control}
          placeholder="Enter Your First Name"
        />

        {/* Last Name */}
        <FormInput
          label="Last Name"
          name="lastName"
          control={control}
          placeholder="Enter Your Last Name"
        />

        {/* Email */}
        <FormInput
          label="Email Address"
          name="email"
          control={control}
          placeholder="Enter Your Email"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Biometric */}
        <TouchableOpacity
          style={styles.biometricRow}
          onPress={() => setBiometric(!biometric)}
        >
          <Ionicons name="finger-print" size={22} color="#4A6CF7" />
          <Text style={styles.biometricText}>Use Biometric Login</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <Button
          title="Log In"
          onPress={() => navigation.navigate("MainTabs")}
        />

        {/* Keep Logged In */}
        <View style={styles.keepRow}>
          <Text>Keep me logged in</Text>
          <CustomSwitch  value={keepLoggedIn} onValueChange={setKeepLoggedIn} />
        </View>

        {/* Signup */}
        <TouchableOpacity
          style={{ marginTop: 20 }}
          onPress={() => navigation.navigate("Signup")}
        >
          <Text style={styles.signup}>
            Don't have an account?{" "}
            <Text style={{ color: "#4A6CF7" }}>Sign Up</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoginScreen;
