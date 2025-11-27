import { Tabs } from "expo-router";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { View, Text, StyleSheet, Platform } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: "#4e73df",
        tabBarInactiveTintColor: "#718096",
        tabBarLabelStyle: styles.tabLabel,
        headerStyle: styles.header,
        headerTitleStyle: styles.headerTitle,
        headerTintColor: "#2d3748",
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons 
              name={focused ? "home" : "home-outline"} 
              size={size} 
              color={color} 
            />
          ),
          headerTitle: "Home",
        }}
      />
      
      <Tabs.Screen
        name="applications"
        options={{
          title: "Applications",
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialIcons 
              name={focused ? "description" : "description"} 
              size={size} 
              color={color} 
            />
          ),
          headerTitle: "My Applications",
        }}
      />
      
      <Tabs.Screen
        name="messages"
        options={{
          title: "Messages",
          tabBarIcon: ({ color, size, focused }) => (
            <View>
              <Ionicons 
                name={focused ? "chatbubble" : "chatbubble-outline"} 
                size={size} 
                color={color} 
              />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </View>
          ),
          headerTitle: "Messages",
        }}
      />
      
      <Tabs.Screen
        name="documents"
        options={{
          title: "Documents",
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialIcons 
              name={focused ? "cloud-upload" : "cloud-upload"} 
              size={size} 
              color={color} 
            />
          ),
          headerTitle: "Document Upload",
        }}
      />
      
      <Tabs.Screen
        name="recommendations"
        options={{
          title: "Recommend",
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialIcons 
              name={focused ? "school" : "school"} 
              size={size} 
              color={color} 
            />
          ),
          headerTitle: "University Recommendations",
        }}
      />
       <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons 
              name={focused ? "person" : "person-outline"} 
              size={size} 
              color={color} 
            />
          ),
          headerTitle: "My Profile",
        }}
      />
      
      <Tabs.Screen
        name="support"
        options={{
          title: "Support",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons 
              name={focused ? "help-circle" : "help-circle-outline"} 
              size={size} 
              color={color} 
            />
          ),
          headerTitle: "Support & Help",
        }}
      />
      
      <Tabs.Screen
        name="counselling"
        options={{
          title: "Counselling",
          tabBarIcon: ({ color, size, focused }) => (
            <FontAwesome5 
              name={focused ? "user-friends" : "user-friends"} 
              size={size - 2} 
              color={color} 
            />
          ),
          headerTitle: "Book Counselling",
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    height: Platform.OS === 'ios' ? 100 : 90, // Much shorter height
    paddingBottom: Platform.OS === 'ios' ? 4 : 3, // Minimal bottom padding
    paddingTop: 4, // Reduced top padding
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 8,
  },
  tabLabel: {
    fontSize: 10, // Even smaller font
    fontWeight: "500",
    marginTop: 1, // Minimal margin
    marginBottom: 2, // Add bottom margin to push everything up
  },
  header: {
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: "600",
    color: "#2d3748",
  },
  badge: {
    position: "absolute",
    right: -6,
    top: -4,
    backgroundColor: "#e53e3e",
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#ffffff",
  },
  badgeText: {
    color: "#ffffff",
    fontSize: 10,
    fontWeight: "bold",
  },
});