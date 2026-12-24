import { useState } from "react";
import { View, Text, Pressable, StyleSheet, ActivityIndicator } from "react-native";

export default function HomeScreen() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handlePickVideo = () => {
    // পরবর্তী ধাপে expo-image-picker দিয়ে গ্যালারি/ফাইল থেকে ভিডিও নেওয়া হবে
    setSelectedVideo("sample-english-video.mp4");
    setStatusMessage(null);
  };

  const handleUploadVideo = () => {
    if (!selectedVideo) return;
    setUploading(true);
    setStatusMessage("Queued for English to Bangla dubbing...");
    setTimeout(() => {
      setUploading(false);
      setStatusMessage("Ready to connect dubbing API.");
    }, 600);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bangladub</Text>
      <Text style={styles.subtitle}>
        Select an English video to dub into Bangla
      </Text>

      <Pressable style={styles.button} onPress={handlePickVideo}>
        <Text style={styles.buttonText}>Select Video</Text>
      </Pressable>

      {selectedVideo && (
        <View style={styles.card}>
          <Text style={styles.fileText}>Selected: {selectedVideo}</Text>
          <Pressable
            style={[styles.uploadButton, uploading && styles.disabledButton]}
            onPress={handleUploadVideo}
            disabled={uploading}
          >
            {uploading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Upload for Dubbing</Text>
            )}
          </Pressable>
        </View>
      )}

      {statusMessage && <Text style={styles.statusText}>{statusMessage}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 8 },
  subtitle: { fontSize: 15, textAlign: "center", marginBottom: 24 },
  button: { backgroundColor: "#111827", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10 },
  uploadButton: { backgroundColor: "#0f766e", paddingHorizontal: 20, paddingVertical: 12, borderRadius: 10, marginTop: 12, alignItems: "center" },
  disabledButton: { opacity: 0.6 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  card: { marginTop: 20, alignItems: "center" },
  fileText: { fontSize: 14, fontWeight: "500" },
  statusText: { marginTop: 16, fontSize: 14, textAlign: "center" },
});
