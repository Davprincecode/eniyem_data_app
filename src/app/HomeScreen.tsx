
import { View, Text, TouchableOpacity } from 'react-native'
import { useRouter }  from "expo-router";

export default function HomeScreen() {
    const navigator = useRouter();
  return (
    <View>
      <Text>Home Screennnnnm</Text>  
      <TouchableOpacity onPress={() => navigator.navigate("/TestComponent")}>
                <Text>go to TestComponent</Text> 
            </TouchableOpacity>
    </View>
  )
}
