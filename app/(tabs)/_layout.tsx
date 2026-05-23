import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  const activeColor = "#B8892A";
  const inactiveColor = "#999";

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,

        tabBarStyle: {
          position: "absolute",
          left: 14,
          right: 14,
          bottom: 0,

          height: 72,
          paddingBottom: 10,
          paddingTop: 10,

          borderRadius: 22,
          backgroundColor: "#FFFFFF",

          borderTopWidth: 0,

          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: 5,
          },
          shadowOpacity: 0.08,
          shadowRadius: 10,

          elevation: 10,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
          marginTop: 2,
        },
      }}
    >

      {/* HOME */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={focused ? 30 : 26}
              color={color}
            />
          ),
        }}
      />

      {/* AT HOME */}
      <Tabs.Screen
        name="atHome"
        options={{
          title: "At Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "grid" : "grid-outline"}
              size={focused ? 30 : 26}
              color={color}
            />
          ),
        }}
      />

      {/* AT THE SALON */}
      <Tabs.Screen
        name="atSalon"
        options={{
          title: "At Salon",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "storefront" : "storefront-outline"}
              size={focused ? 30 : 26}
              color={color}
            />
          ),
        }}
      />

      {/* PROFILE */}
      <Tabs.Screen
        name="services"
        options={{
          title: "Services",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "sparkles" : "sparkles-outline"}
              size={focused ? 30 : 26}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}