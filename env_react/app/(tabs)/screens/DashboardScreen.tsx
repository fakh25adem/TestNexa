import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {jwtDecode} from "jwt-decode";

interface MyJwtPayload {
  email: string;
  userId: number;
  iat: number;
  exp: number;
}
export default function DashboardScreen({ navigation }: any) {
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    const fetchUserEmail = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        if (token) {
        const decoded = jwtDecode<MyJwtPayload>(token);
          setEmail(decoded.email);
        } else {
          navigation.replace("login");
        }
      } catch (error) {
        console.log("Erreur de décodage du token:", error);
      }
    };
    fetchUserEmail();
  }, [navigation]);

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    navigation.replace("login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue 👋</Text>
      <Text style={styles.email}>{email}</Text>
      <View style={styles.btnContainer}>
        <Button title="Logout" onPress={handleLogout} color="#ff4d4d" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  email: {
    fontSize: 18,
    color: "#666",
    marginBottom: 30,
  },
  btnContainer: {
    width: "60%",
  },
});
