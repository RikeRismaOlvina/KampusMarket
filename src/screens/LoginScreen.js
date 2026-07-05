import { useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import CustomButton from "../components/CustomButton";
import CustomInput from "../components/CustomInput";

const LoginScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // 1. Cek apakah nama kosong
    if (!name.trim()) {
      Alert.alert("Validasi Gagal", "Nama lengkap wajib diisi!");
      return;
    }

    // 2. Kunci Login HANYA untuk 1 Akun Contoh
    if (email !== "rikerismaolvina.s@student.uir.ac.id" || password !== "123456") {
      Alert.alert(
        "Login Gagal",
        "Email atau password salah! \n\nGunakan akun demo:\nEmail: rikerismaolvina.s@student.uir.ac.id\nPassword: 123456"
      );
      return;
    }

    // Jika berhasil masuk
    navigation.replace("MainTabs");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>KampusMarket</Text>
      <Text style={styles.subtitle}>Silakan masuk ke akun Anda</Text>

      <CustomInput
        label="Nama Lengkap"
        placeholder="Masukkan nama Anda"
        value={name}
        onChangeText={setName}
      />

      <CustomInput
        label="Email Mahasiswa"
        placeholder="contoh@student.uir.ac.id"
        value={email}
        onChangeText={setEmail}
      />

      <CustomInput
        label="Password"
        placeholder="Minimal 6 karakter"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true} 
      />

      <CustomButton
        title="Masuk"
        onPress={handleLogin}
        style={{ marginTop: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#f8f9fa" },
  title: { fontSize: 32, fontWeight: "bold", textAlign: "center", color: "#000", marginBottom: 5 },
  subtitle: { fontSize: 16, textAlign: "center", color: "#666", marginBottom: 30 },
});

export default LoginScreen;