import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import styles from "./styles";
// import { Colors } from "../../theme/colors";

type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, "Onboarding">;

const OnboardingScreen = ({ navigation }: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={require("../../assets/images/onboarding.png")}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <View style={styles.bottomContainer}>
        <Text style={styles.title}>Your Credit Score</Text>

        <Text style={styles.description}>
          We provide you with the tools to monitor,{"\n"}
          understand, and improve your credit score.
        </Text>

        <View style={styles.footer}>
          <View style={{ flex: 1, borderWidth: 1, borderColor: "#ffff" }} />

          <View style={styles.nextBorder}>
            <TouchableOpacity
              style={styles.nextButton}
              activeOpacity={0.8}
              onPress={() => navigation.navigate("Login")}
            >
              <Ionicons name="arrow-forward" size={26} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default OnboardingScreen;
