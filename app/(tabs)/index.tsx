import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.heroBox}>
        <Image
          source={{ uri: "https://images.unsplash.com/photo-1580281658629-7d5ff90c4f1b" }}
          style={styles.heroImage}
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>HealthScan</Text>
          <Text style={styles.heroSubtitle}>Smart • Fast • Accessible</Text>
        </View>
      </View>

      {/* Quick Scan Buttons */}
      <Text style={styles.sectionTitle}>Start Health Check</Text>
      <View style={styles.scanRow}>
        <TouchableOpacity style={styles.scanCard}>
          <Ionicons name="camera" size={40} color="#ffffff" />
          <Text style={styles.scanCardText}>Camera Scan</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.scanCardBlue}>
          <Ionicons name="cloud-upload" size={40} color="#ffffff" />
          <Text style={styles.scanCardText}>Upload Report</Text>
        </TouchableOpacity>
      </View>

      {/* Accessibility Features */}
      <Text style={styles.sectionTitle}>Accessibility</Text>
      <View style={styles.accessCard}>
        <TouchableOpacity style={styles.accessRow}>
          <Ionicons name="mic" size={26} color="#333" />
          <Text style={styles.accessText}>Voice Commands</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.accessRow}>
          <Ionicons name="resize" size={26} color="#333" />
          <Text style={styles.accessText}>Large Buttons</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.accessRow}>
          <Ionicons name="volume-high" size={26} color="#333" />
          <Text style={styles.accessText}>Audio Guidance</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.accessRow}>
          <Ionicons name="contrast" size={26} color="#333" />
          <Text style={styles.accessText}>High Contrast Mode</Text>
        </TouchableOpacity>
      </View>

      {/* Recent Activity */}
      <Text style={styles.sectionTitle}>Recent Activity</Text>
      <View style={styles.recentBox}>
        <View style={styles.recentItem}>
          <Ionicons name="checkmark-circle" size={22} color="#4CAF50" />
          <Text style={styles.recentText}>Skin Scan • 18 Nov</Text>
        </View>
        <View style={styles.recentItem}>
          <Ionicons name="checkmark-circle" size={22} color="#4CAF50" />
          <Text style={styles.recentText}>Eye Report • 16 Nov</Text>
        </View>
        <View style={styles.recentItem}>
          <Ionicons name="checkmark-circle" size={22} color="#4CAF50" />
          <Text style={styles.recentText}>Nutrition Check • 14 Nov</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F6FF",
    paddingHorizontal: 18,
  },

  heroBox: {
    height: 220,
    borderRadius: 20,
    overflow: "hidden",
    marginTop: 20,
    marginBottom: 25,
  },

  heroImage: {
    width: "100%",
    height: "100%",
  },

  heroOverlay: {
    position: "absolute",
    bottom: 20,
    left: 20,
  },

  heroTitle: {
    color: "#000000",
    fontSize: 32,
    fontWeight: "bold",
  },

  heroSubtitle: {
    color: "#000000",
    fontSize: 16,
    opacity: 0.9,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 10,
    marginTop: 10,
  },

  scanRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  scanCard: {
    backgroundColor: "#4CAF50",
    paddingVertical: 28,
    borderRadius: 18,
    width: "48%",
    alignItems: "center",
  },

  scanCardBlue: {
    backgroundColor: "#3B82F6",
    paddingVertical: 28,
    borderRadius: 18,
    width: "48%",
    alignItems: "center",
  },

  scanCardText: {
    color: "white",
    fontSize: 16,
    marginTop: 8,
    fontWeight: "bold",
  },

  accessCard: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 18,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },

  accessRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },

  accessText: {
    marginLeft: 12,
    fontSize: 16,
    color: "#333",
  },

  recentBox: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 18,
    marginTop: 10,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  recentItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },

  recentText: {
    marginLeft: 8,
    fontSize: 15,
  },
});
