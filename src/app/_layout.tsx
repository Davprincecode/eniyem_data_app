
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Stack } from "expo-router";
import HomeScreen from "./HomeScreen";
import TestComponent from './TestComponent';
import TabLayout from '@/{tab}/_layout';

export default function RootLayout() {

  const Stack = createNativeStackNavigator();
  // const Stack = createStackNavigator();
  const Drawer = createDrawerNavigator();
  return(

       <Drawer.Navigator >
          {/* <Drawer.Screen name="home" component={HomeScreen} options={{title : "home pagee"}}/>
          <Drawer.Screen name="TestComponent" component={TabLayout} options={{title : "test pagee"}}/> */}
          <Drawer.Screen name="(tab)" component={TabLayout} />
       </Drawer.Navigator>
    

    // <Stack />
  ) 
  
}
