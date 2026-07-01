import { StyleSheet } from "react-native";
import { Colors } from "../../theme";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,

    paddingTop: 50,
  },

  cardContainer: {
    flex: 1,
    backgroundColor: Colors.white,
    marginTop: 10,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 12,
    paddingTop: 10,
  },

  searchBox: {
    marginTop: 20,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: -10,
  },

  listContent: {
    paddingBottom: 100,
  },

  sectionHeader: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "500",
    color: Colors.black,
  },

  rightText: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: "500",
  },

  chatButton: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 95,
    height: 54,
    backgroundColor: Colors.primary,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,
    shadowColor: Colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 6,
    },
  },

  chatButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});

export default styles