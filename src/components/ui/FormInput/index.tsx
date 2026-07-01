import React from "react";
import { View, Text, TextInput, TextInputProps } from "react-native";
import { Control, Controller, FieldValues, Path } from "react-hook-form";

import styles from "./styles";
import { Colors } from "../../../theme";

interface FormInputProps<T extends FieldValues> extends TextInputProps {
  label: string;
  name: Path<T>;
  control: Control<T>;
}

const FormInput = <T extends FieldValues>({
  label,
  name,
  control,
  ...textInputProps
}: FormInputProps<T>) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        <Text style={styles.required}> *</Text>
      </Text>

      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, value } }) => (
          <TextInput
            {...textInputProps}
            value={value}
            onChangeText={onChange}
            style={styles.input}
            placeholderTextColor={Colors.placeholderTextColor}
          />
        )}
      />
    </View>
  );
};

export default FormInput;
