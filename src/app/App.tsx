import { View, Text } from 'react-native'
import { NavigationContainer } from "@react-navigation/native";
import React from 'react'
import RootLayout from './_layout';

export default function App() {
  return (
    <NavigationContainer>
       <RootLayout/>
    </NavigationContainer>
  )
}