import { Image } from "expo-image";
import { ActivityIndicator, Platform, StyleSheet, View } from "react-native";
import ParallaxScrollView from "@/src/components/parallax-scroll-view";
import { HelloWave } from "@/src/components/hello-wave";
import { ThemedText } from "@/src/components/themed-text";
import { ThemedView } from "@/src/components/themed-view";
import { Link, Redirect } from "expo-router";
import { useAuth } from "@/src/context/AuthContext";

export default function HomeScreen() {
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (session) {
    return (
      <View>
        <ThemedText>you have reached home screen</ThemedText>
      </View>
    );
  }

  return <Redirect href="/(auth)/login" />;
}
