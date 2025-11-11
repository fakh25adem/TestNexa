import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import api from "../services/api";

export default function RegisterScreen({ navigation }: any) {
  const [form, setForm] = useState({
    name: "",
    surname: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
  });

  const [countryCode, setCountryCode] = useState("+216");

  const handleChange = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

  const handleRegister = async () => {
    if (form.password !== form.confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }

    const fullPhone = `${countryCode}${form.phone}`; // concat indicatif + numéro

    try {
      await api.post("/register", { ...form, phone: fullPhone }); // on remplace le phone ici
      alert("✅ Inscription réussie !");
      navigation.navigate("login");
    } catch (error: any) {
      alert("Erreur : " + error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Premiers pas avec Nexa! 🎉</Text>
      <Text style={styles.subtitle}>Très bien, apprenons à nous connaître!</Text>

      <View style={styles.row}>
        <TextInput
          style={[styles.input, { flex: 1, marginRight: 5 }]}
          placeholder="Nom"
          onChangeText={(t) => handleChange("name", t)}
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Prénom"
          onChangeText={(t) => handleChange("surname", t)}
        />
      </View>

      <TextInput
        style={styles.input}
        placeholder="Saisissez votre adresse e-mail"
        onChangeText={(t) => handleChange("email", t)}
      />
      <TextInput
        style={styles.input}
        placeholder="Nom d'utilisateur"
        onChangeText={(t) => handleChange("username", t)}
      />
      <TextInput
        style={styles.input}
        placeholder="Saisissez votre mot de passe"
        secureTextEntry
        onChangeText={(t) => handleChange("password", t)}
      />
      <TextInput
        style={styles.input}
        placeholder="Confirmez le mot de passe"
        secureTextEntry
        onChangeText={(t) => handleChange("confirmPassword", t)}
      />

      {/* Sélecteur de pays + numéro */}
      <View style={styles.phoneRow}>
        <View style={styles.col2}>
          <Picker
            selectedValue={countryCode}
            onValueChange={(value) => setCountryCode(value)}
            style={styles.picker}
          >
            <Picker.Item label="+216" value="+216" />
            <Picker.Item label="+33" value="+33" />
            <Picker.Item label="+1" value="+1" />
            <Picker.Item label="+44" value="+44" />
          </Picker>
        </View>
        <View style={styles.col10}>
          <TextInput
            style={styles.input}
            placeholder="Numéro de téléphone"
            keyboardType="phone-pad"
            onChangeText={(t) => handleChange("phone", t)}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Continuer</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>
        Vous avez déjà un compte ?{" "}
        <Text style={styles.link} onPress={() => navigation.navigate("login")}>
          Se connecter
        </Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 25, backgroundColor: "#ffffffff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 14, color: "#555", marginBottom: 20 },
  input: {
    color: "#838383ff",
    backgroundColor: "#ffffffff",
    borderWidth: 1,
    borderColor: "#000000",
    borderRadius: 8,
    padding: 12,
    marginVertical: 5,
  },
  row: { flexDirection: "row" },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 5,
  },
  col2: { flex: 2, marginRight: 8 },
  col10: { flex: 10 },
  picker: {
    color: "#a5a4a4ff",
    backgroundColor: "#ffffffff",
    borderWidth: 1,
    borderColor: "#000000",
    borderRadius: 8,
    padding: 12,
    marginVertical: 5,
  },
  button: { backgroundColor: "#000", padding: 15, borderRadius: 8, marginTop: 20 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  footerText: { textAlign: "center", marginTop: 20 },
  link: { color: "#000", fontWeight: "bold" },
});
