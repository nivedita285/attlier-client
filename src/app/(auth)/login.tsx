import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useAuth } from "@/src/context/AuthContext";
import Blur from "@/src/assets/svg/Blur.svg";
import Google from "@/src/assets/svg/google.svg";
import Apple from "@/src/assets/svg/apple.svg";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);
  const [emailError, setEmailError] = useState("");

  const isValidEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const onEmailChange = (value: string) => {
    setEmail(value);

    if (!emailTouched) {
      return;
    }

    setEmailError(
      value.trim().length === 0 || isValidEmail(value)
        ? ""
        : "Please enter a valid email address.",
    );
  };

  const emailLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert("Missing info", "Please enter both email and password.");
      return;
    }

    if (!isValidEmail(email)) {
      setEmailTouched(true);
      setEmailError("Please enter a valid email address.");
      return;
    }

    try {
      setIsSubmitting(true);
      await signIn(email.trim(), password);
      router.replace("/(tabs)");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to sign in right now.";
      Alert.alert("Sign in failed", message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const googleLogin = async () => {};

  const appleLogin = async () => {};

  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView className="flex-1" edges={["top"]}>
      <KeyboardAvoidingView behavior="height" className="flex-1">
        <ScrollView
          contentContainerStyle={{ flex: 1 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View className="relative flex-1 overflow-hidden bg-[#f2f3f5] px-6 pt-20">
            <Blur width="100%" height={250} style={styles.blurBackground} />

            <View className="mb-10 items-center">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#3d66e8]">
                <Feather name="shield" size={18} color="#fff" />
              </View>
            </View>

            <Text className="text-[44px] font-bold leading-[52px] text-[#1d2129]">
              Sign in to your{"\n"}Account
            </Text>
            <Text className="mt-3 text-[15px] text-[#858b93]">
              Enter your email and password to log in
            </Text>

            <TextInput
              value={email}
              onChangeText={onEmailChange}
              onBlur={() => {
                setEmailTouched(true);
                setEmailError(
                  email.trim().length === 0 || isValidEmail(email)
                    ? ""
                    : "Please enter a valid email address.",
                );
              }}
              placeholder="exampleuser@gmail.com"
              placeholderTextColor="#bebebe"
              autoCapitalize="none"
              keyboardType="email-address"
              className={`mt-8 h-14 rounded-xl bg-white px-4 text-[15px] text-[#1d2129] ${
                emailError
                  ? "border border-[#ef4444]"
                  : "border border-transparent"
              }`}
            />
            {emailError ? (
              <Text className="mt-1 text-[12px] text-[#ef4444]">
                {emailError}
              </Text>
            ) : null}

            <View className="mt-4 h-14 flex-row items-center rounded-xl bg-white px-4">
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="*******"
                placeholderTextColor="#bebebe"
                secureTextEntry={!isPasswordVisible}
                className="flex-1 text-[15px] text-[#1d2129]"
              />
              <Pressable onPress={() => setIsPasswordVisible((prev) => !prev)}>
                <Feather
                  name={isPasswordVisible ? "eye" : "eye-off"}
                  size={17}
                  color="#99a0a8"
                />
              </Pressable>
            </View>

            <View className="mt-5 flex-row items-center justify-between">
              <Pressable
                className="flex-row items-center"
                onPress={() => setRememberMe((prev) => !prev)}
              >
                <View className="mr-2 h-4 w-4 items-center justify-center rounded-[3px] border border-[#99a0a8]">
                  {rememberMe ? (
                    <Feather name="check" size={11} color="#2563eb" />
                  ) : null}
                </View>
                <Text className="text-[14px] text-[#6e747c]">Remember me</Text>
              </Pressable>
              <TouchableOpacity>
                <Text className="text-[14px] font-semibold text-[#3d66e8]">
                  Forgot Password ?
                </Text>
              </TouchableOpacity>
            </View>

            <Pressable
              onPress={emailLogin}
              disabled={isSubmitting}
              className="mt-6 h-14 items-center justify-center rounded-xl bg-[#2f62e8]"
            >
              <Text className="text-[18px] font-semibold text-white">
                {isSubmitting ? "Signing in..." : "Log In"}
              </Text>
            </Pressable>

            <View className="mt-6 flex-row items-center">
              <View className="h-px flex-1 bg-[#d7d9de]" />
              <Text className="mx-4 text-[14px] text-[#8c929a]">Or</Text>
              <View className="h-px flex-1 bg-[#d7d9de]" />
            </View>

            {Platform.OS === "android" && (
              <TouchableOpacity
                onPress={googleLogin}
                className="mt-5 h-14 flex-row items-center justify-center rounded-xl bg-white"
              >
                <Google />
                <Text className="ml-3 text-[18px] font-semibold text-[#1d2129]">
                  Continue with Google
                </Text>
              </TouchableOpacity>
            )}

            {Platform.OS === "ios" && (
              <TouchableOpacity
                onPress={appleLogin}
                className="mt-3 h-14 flex-row items-center justify-center rounded-xl bg-white"
              >
                <Apple />
                <Text className="ml-3 text-[18px] font-semibold text-[#1d2129]">
                  Continue with Apple
                </Text>
              </TouchableOpacity>
            )}

            <View className="mt-auto mb-8 flex-row items-center justify-center">
              <Text className="text-[15px] text-[#7f8690]">
                Don&apos;t have an account?{" "}
              </Text>
              <Pressable onPress={() => router.push("/(auth)/signup")}>
                <Text className="text-[15px] font-semibold text-[#2f62e8]">
                  Sign Up
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  blurBackground: {
    left: 0,
    position: "absolute",
    top: 0,
  },
});
