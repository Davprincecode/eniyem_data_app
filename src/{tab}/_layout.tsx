import { Tabs } from "expo-router";

export default function TabLayout() {
  return( 
  <Tabs>
    <Tabs.Screen name="home" options={{title : "home tab pagee"}}/>
    <Tabs.Screen name="TestComponent" options={{title : "test tab pagee"}}/>
  </Tabs>
);
}
