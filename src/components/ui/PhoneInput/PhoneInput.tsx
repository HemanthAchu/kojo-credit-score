import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Controller, Control, FieldValues, Path } from "react-hook-form";

import CountryPicker, {
  Country,
  CountryCode,
} from "react-native-country-picker-modal";

import { Ionicons } from "@expo/vector-icons";

import styles from "./styles";
import { Colors } from "../../../theme";

interface PhoneInputProps<T extends FieldValues> {
  label: string;
  name: Path<T>;
  control: Control<T>;
  placeholder?: string;
}

const PhoneInput = <T extends FieldValues>({
  label,
  name,
  control,
  placeholder,
}: PhoneInputProps<T>) => {
  const [countryCode, setCountryCode] = useState<CountryCode>("IN");

  const [callingCode, setCallingCode] = useState("91");

  const [visible, setVisible] = useState(false);

  const onSelect = (country: Country) => {
    setCountryCode(country.cca2);

    if (country.callingCode.length > 0) {
      setCallingCode(country.callingCode[0]);
    }

    setVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        <Text style={styles.required}> *</Text>
      </Text>

      <View style={styles.inputContainer}>
        {/* Country Picker */}
        <TouchableOpacity
          style={styles.countryButton}
          onPress={() => setVisible(true)}
        >
          <CountryPicker
            visible={visible}
            withFilter
            withFlag
            withCallingCode
            withEmoji
            withModal
            countryCode={countryCode}
            onClose={() => setVisible(false)}
            onSelect={onSelect}
          />

          <Ionicons name="chevron-down" size={16} color="#666" />
        </TouchableOpacity>

        {/* Phone */}
        <Controller
          control={control}
          name={name}
          render={({ field: { onChange, value } }) => (
            <TextInput
              placeholder={placeholder}
              value={value}
              keyboardType="phone-pad"
              onChangeText={onChange}
              style={styles.input}
              placeholderTextColor={Colors.placeholderTextColor}
            
            />
          )}
        />
      </View>
    </View>
  );
};

export default PhoneInput;
