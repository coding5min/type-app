import { Tabs } from "expo-router";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#020617" },
        tabBarActiveTintColor: "#22c55e",
      }}
    >
      <Tabs.Screen name="ref" options={{ title: "useRef" }} />
      <Tabs.Screen name="compare" options={{ title: "Compare" }} />
      <Tabs.Screen name="anim" options={{ title: "Anim" }} />
      <Tabs.Screen name="state" options={{ title: "useState" }} />
    </Tabs>
  );
}