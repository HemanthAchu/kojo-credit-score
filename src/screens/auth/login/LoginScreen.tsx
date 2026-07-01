import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useForm } from "react-hook-form";

import styles from "./styles";
import Button from "../../../components/ui/Button/Button";
import FormInput from "../../../components/ui/FormInput";
import PhoneInput from "../../../components/ui/PhoneInput/PhoneInput";
import CustomSwitch from "../../../components/ui/CustomSwitch/CustomSwitch";
import { Colors } from "../../../theme";

type LoginFormData = {
  phone: string;
  firstName: string;
  lastName: string;
  email: string;
};

const LoginScreen = ({ navigation }: any) => {
  const [biometric, setBiometric] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);

  const { control } = useForm<LoginFormData>({
    defaultValues: {
      phone: "",
      firstName: "",
      lastName: "",
      email: "",
    },
  });

  const onLogin = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.navigate("MainTabs");
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.inner}>
        <View style={styles.header}>
          <Image
            source={require("../../../assets/images/kojo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.subtitle}>Ally in Debt</Text>
        </View>

        <PhoneInput<LoginFormData>
          label="Phone Number"
          name="phone"
          control={control}
          placeholder="Enter Your Phone Number"
        />

        <FormInput
          label="First Name"
          name="firstName"
          control={control}
          placeholder="Enter Your First Name"
        />

        <FormInput
          label="Last Name"
          name="lastName"
          control={control}
          placeholder="Enter Your Last Name"
        />

        <FormInput
          label="Email Address"
          name="email"
          control={control}
          placeholder="Enter Your Email"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TouchableOpacity
          style={styles.biometricRow}
          onPress={() => setBiometric(!biometric)}
          activeOpacity={0.7}
        >
          <Ionicons name="finger-print" size={22} color={Colors.primary} />

          <Text style={styles.biometricText}>Use Biometric Login</Text>
        </TouchableOpacity>

        <Button
          title="Log In"
          onPress={onLogin}
          loading={loading}
          disabled={loading}
        />

        <View style={styles.keepRow}>
          <Text style={styles.textStyle}>Keep me logged in</Text>
          <View
            style={{
              transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }],
              paddingRight: 5,
            }}
          >
            <CustomSwitch
              value={keepLoggedIn}
              onValueChange={setKeepLoggedIn}
            />
          </View>
        </View>

        <TouchableOpacity
          style={{ marginTop: 20 }}
          onPress={() => navigation.navigate("Signup")}
        >
          <View style={[styles.keepRow, { justifyContent: "center" }]}>
            <Text style={styles.signupText}>Don't have an account ?</Text>

            <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
              <Text style={styles.signupLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoginScreen;
