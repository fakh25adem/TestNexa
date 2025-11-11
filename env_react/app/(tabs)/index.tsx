import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import RegisterScreen from "../(tabs)/screens/RegisterScreen";
import LoginScreen from "../(tabs)/screens/LoginScreen";
import DashboardScreen from "./screens/DashboardScreen";

const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="login">
      <Stack.Screen name="login" component={LoginScreen} />
      <Stack.Screen name="register" component={RegisterScreen} />
      <Stack.Screen name="dashboard" component={DashboardScreen} />
    </Stack.Navigator>
  );
}
