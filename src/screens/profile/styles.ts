import { StyleSheet } from "react-native";
import { Colors } from "../../theme";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    paddingBottom: 30,
  },

  sheet: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 30,
    marginTop: 10,
  },

  card: {
    borderRadius: 16,
    paddingHorizontal: 16,
    marginTop: 2,
  },

  sectionTitle: {
    marginTop: 8,
    marginBottom: 8,
    fontSize: 18,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginLeft: 4,
  },
});

export default styles;
