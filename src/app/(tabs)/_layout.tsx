import { Feather } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";
import { Platform, Text, View } from "react-native";
import Capture from "../../assets/svg/capture.svg";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#3b82f6",
        tabBarInactiveTintColor: "#4b5563",
        tabBarLabelStyle: {
          fontSize: 16,
          fontWeight: "500",
          marginTop: -4,
        },
        tabBarStyle: {
          backgroundColor: "#f3f4f6",
          borderTopWidth: 0,
          borderRadius: 24,
          bottom: 20,
          elevation: 0,
          height: 110,
          left: 14,
          paddingBottom: Platform.OS === "ios" ? 20 : 12,
          paddingTop: 12,
          position: "absolute",
          right: 14,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Feather name="home" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="wardrobe/index"
        options={{
          title: "Wardrobe",
          tabBarIcon: ({ color }) => (
            <Feather name="search" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="generate/index"
        options={{
          title: "",
          tabBarIcon: () => (
            <View
              style={{
                alignItems: "center",
                backgroundColor: "#4c9af5",
                borderRadius: 24,
                height: 22,
                justifyContent: "center",
                marginTop: -48,
                width: 22,
              }}
            >
              <Capture />
            </View>
          ),
          tabBarLabel: () => <Text />,
        }}
      />
      <Tabs.Screen
        name="reports/index"
        options={{
          title: "History",
          tabBarIcon: ({ color }) => (
            <Feather name="clock" size={22} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <Feather name="user" size={22} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
