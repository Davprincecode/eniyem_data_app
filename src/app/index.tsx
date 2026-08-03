import { useRouter } from "expo-router";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";

export default function Index() {
  const navigator = useRouter();
  return (
    <View style={styles.container}>
      <Text>let stack</Text>
     
      <TouchableOpacity onPress={() => navigator.push("/Home")}>
          <Text>go to home</Text> 
      </TouchableOpacity>
    </View>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
