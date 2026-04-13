import { Feather } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

import Blur from "@/src/assets/svg/Blur.svg";
import { useAuth } from "@/src/context/AuthContext";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export default function SignUpScreen() {
  const router = useRouter();
  const { signUp } = useAuth();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async () => {
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password) {
      Alert.alert("Missing info", "Please fill in all fields.");
      return;
    }

    try {
      setIsSubmitting(true);
      await signUp({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        password,
      });
      router.replace("/(tabs)");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unable to sign up right now.";
      Alert.alert("Sign up failed", message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView className="flex-1" edges={["top"]}>
      <KeyboardAvoidingView behavior="padding" className="flex-1">
        <ScrollView
          contentContainerStyle={{ flex: 1 }}
          showsVerticalScrollIndicator={true}
          keyboardShouldPersistTaps="handled"
        >
          <View className="relative flex-1 overflow-hidden bg-[#eef1f4] px-[18px] pt-[72px]">
            <View className="absolute left-0 top-0">
              <Blur width={430} height={250} />
            </View>

            <Pressable className="mb-7 w-6" onPress={() => router.back()}>
              <Feather name="arrow-left" size={18} color="#1d2129" />
            </Pressable>

            <Text className="text-[44px] font-bold leading-[52px] text-[#1f2328]">
              Register
            </Text>
            <Text className="mb-4 mt-1.5 text-[15px] text-[#808792]">
              Create an account to continue!
            </Text>

            <TextInput
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Lois"
              placeholderTextColor="#1d2129"
              className="mt-2.5 h-[46px] rounded-[10px] bg-[#f7f7f8] px-3 text-[15px] text-[#1d2129]"
            />

            <TextInput
              value={lastName}
              onChangeText={setLastName}
              placeholder="Becket"
              placeholderTextColor="#1d2129"
              className="mt-2.5 h-[46px] rounded-[10px] bg-[#f7f7f8] px-3 text-[15px] text-[#1d2129]"
            />

            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Loisbecket@gmail.com"
              placeholderTextColor="#1d2129"
              autoCapitalize="none"
              keyboardType="email-address"
              className="mt-2.5 h-[46px] rounded-[10px] bg-[#f7f7f8] px-3 text-[15px] text-[#1d2129]"
            />

            <View className="mt-2.5 h-[46px] flex-row items-center rounded-[10px] bg-[#f7f7f8] px-3">
              <TextInput
                value={dob}
                onChangeText={setDob}
                placeholder="18/03/2024"
                placeholderTextColor="#1d2129"
                className="h-full flex-1 text-[15px] text-[#1d2129]"
              />
              <Feather name="calendar" size={14} color="#9aa0a8" />
            </View>

            <View className="mt-2.5 h-[46px] flex-row items-center rounded-[10px] bg-[#f7f7f8] px-3">
              <View className="mr-2.5 flex-row items-center">
                <Text className="mr-1 text-[14px]">🇨🇦</Text>
                <Feather name="chevron-down" size={12} color="#6f7680" />
              </View>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="(454) 726-0592"
                placeholderTextColor="#1d2129"
                keyboardType="phone-pad"
                className="h-full flex-1 text-[15px] text-[#1d2129]"
              />
            </View>

            <View className="mt-2.5 h-[46px] flex-row items-center rounded-[10px] bg-[#f7f7f8] px-3">
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="*******"
                placeholderTextColor="#1d2129"
                secureTextEntry
                className="h-full flex-1 text-[15px] text-[#1d2129]"
              />
              <Feather name="eye-off" size={14} color="#9aa0a8" />
            </View>

            <Pressable
              className={`mt-5 h-[46px] items-center justify-center rounded-[10px] bg-[#2f62e8] ${
                isSubmitting ? "opacity-70" : ""
              }`}
              onPress={onSubmit}
              disabled={isSubmitting}
            >
              <Text className="text-[16px] font-semibold text-white">
                {isSubmitting ? "Creating account..." : "Register"}
              </Text>
            </Pressable>

            <View className="mb-6 mt-auto flex-row items-center justify-center">
              <Text className="text-[14px] text-[#808792]">
                Already have an account?{" "}
              </Text>
              <Link
                href="/(auth)/login"
                className="text-[14px] font-semibold text-[#2f62e8]"
              >
                Log in
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
