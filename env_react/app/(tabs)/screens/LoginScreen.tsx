import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import api from "../services/api";
import AsyncStorage from "@react-native-async-storage/async-storage";
export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await api.post("/login", { email, password });
      alert("✅ Connexion réussie !");
      await AsyncStorage.setItem("token", res.data.token);
      navigation.navigate("dashboard");

    } catch (err: any) {
      alert("Erreur de connexion : " + err.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue chez Nexa ! 👋</Text>
      <Text style={styles.subtitle}>Connectez-vous à votre compte existant</Text>

      <TextInput style={styles.input} placeholder="Saisissez votre adresse e-mail" onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Saisissez votre mot de passe" secureTextEntry onChangeText={setPassword} />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Se connecter</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        Vous {"n'avez"} pas de compte ?{" "}
        <Text style={styles.link} onPress={() => navigation.navigate("register")}>
            {"S'inscrire"}
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 25 ,  backgroundColor: "#ffffffff"  },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 14, color: "#555", marginBottom: 20 },
  input: { color: "#a5a4a4ff",backgroundColor: "#ffffffff", borderRadius: 8, borderWidth: 1,
  borderColor: "#000000" , padding: 12, marginVertical: 5 },
  button: { backgroundColor: "#000", padding: 15, borderRadius: 8, marginTop: 20 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  footerText: { textAlign: "center", marginTop: 20 },
  link: { color: "#000", fontWeight: "bold" },
});
