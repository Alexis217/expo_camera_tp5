import AsyncStorage from "@react-native-async-storage/async-storage";
import { CameraView, useCameraPermissions } from "expo-camera";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Animated,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ProductManager from "./ProductManager";

// --- Utilidades de red ---
const API_BASE = "https://ixk9cqrvwl5t.share.zrok.io";
const defaultHeaders = { "skip_zrok_interstitial": "true" };

async function uploadImage({ uri, endpoint, fields = {} }) {
  const form = new FormData();
  // Campos extra (por ejemplo cuil)
  Object.entries(fields).forEach(([k, v]) => form.append(k, String(v)));

  // Adjuntar archivo como multipart/form-data
  form.append("image", {
    uri,
    name: "face.jpg",
    type: Platform.select({ ios: "image/jpeg", android: "image/jpeg", default: "image/jpeg" }),
  });

  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: "POST",
    headers: defaultHeaders, // NO establezcas Content-Type manualmente
    body: form,
  });

  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    // Puede devolver vacío o texto si hay proxy; manejamos eso
    data = { ok: res.ok };
  }

  if (!res.ok) {
    const msg = data?.message || data?.error || `Error ${res.status}`;
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }

  return data;
}

// --- App principal con "navegación" sencilla por estado ---
export default function App() {
  const [permission, requestPermission] = useCameraPermissions();

  const [screen, setScreen] = useState("login"); // login | facelogin | faceregister | dashboard
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [faceRegistered, setFaceRegistered] = useState(false);

  // Estados del login clásico
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");

  // Animaciones del login clásico (de tu base)
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const textAnim = useRef(new Animated.Value(0)).current;
  const buttonAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(pulseAnim, { toValue: 1.3, duration: 800, useNativeDriver: true }),
          Animated.timing(glowAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
          Animated.timing(glowAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
        ]),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(textAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(textAnim, { toValue: 0.5, duration: 500, useNativeDriver: true }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(buttonAnim, { toValue: 1.05, duration: 1000, useNativeDriver: true }),
        Animated.timing(buttonAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  // Cargar del storage si ya registró rostro
  useEffect(() => {
    (async () => {
      try {
        const flag = await AsyncStorage.getItem("faceRegistered");
        setFaceRegistered(flag === "true");
      } catch {}
    })();
  }, []);

  // ----- Render por pantalla -----
  if (screen === "facelogin") {
    return (
      <FacialLoginScreen
        onSuccess={() => {
          setIsLoggedIn(true);
          setScreen("dashboard");
        }}
        onCancel={() => setScreen("login")}
      />
    );
  }

  if (screen === "faceregister") {
    return (
      <FacialRegisterScreen
        onRegistered={async () => {
          await AsyncStorage.setItem("faceRegistered", "true");
          setFaceRegistered(true);
          Alert.alert("Listo", "Rostro registrado correctamente");
          setScreen("login");
        }}
        onCancel={() => setScreen("login")}
      />
    );
    
  }

  if (screen === "dashboard") {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>¡Bienvenido!</Text>
        <Text style={styles.infoText}>Has iniciado sesión.</Text>
        <TouchableOpacity style={[styles.button, { marginTop: 24 }]} onPress={() => { setIsLoggedIn(false); setScreen("login"); }}>
          <Text style={styles.buttonText}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === "products") {
    return (
      <ProductManager onBack={() => setScreen("panel")} />
    );
  }

  // --- Pantalla de Login clásico + accesos a facial ---
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido</Text>
      <TextInput
        placeholder="Usuario"
        value={user}
        onChangeText={setUser}
        style={styles.input}
        placeholderTextColor="#ccc"
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
        placeholderTextColor="#ccc"
      />

      {/* Botón login tradicional simulado */}
      <Animated.View style={{ transform: [{ scale: buttonAnim }], width: "100%" }}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setScreen("dashboard")}
        >
          <Text style={styles.buttonText}>Iniciar sesión</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Ingreso por rostro */}
      <TouchableOpacity
        style={[styles.buttonAlt, { marginTop: 14 }]}
        onPress={() => setScreen("facelogin")}
      >
        <Text style={styles.buttonAltText}>Ingresar con rostro</Text>
      </TouchableOpacity>

      {/* Registro de rostro */}
      <TouchableOpacity
        style={[styles.buttonGhost, { marginTop: 10 }]}
        onPress={() => setScreen("faceregister")}
      >
        <Text style={styles.buttonGhostText}>{faceRegistered ? "Actualizar rostro" : "Registrar rostro"}</Text>
      </TouchableOpacity>

      <TouchableOpacity
  style={styles.button}
  onPress={() => setScreen("products")}
>
  <Text style={styles.buttonText}>📦 Gestión de Productos</Text>
</TouchableOpacity>

    </View>
  );
}

// ----- Pantalla: Registro Facial -----
function FacialRegisterScreen({ onRegistered, onCancel }) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);

  const [cuil, setCuil] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!permission) return;
    if (!permission.granted) requestPermission();
  }, [permission]);

  const takeAndSend = async () => {
    try {
      setError("");
      setLoading(true);
      const photo = await cameraRef.current?.takePictureAsync({ quality: 0.6, skipProcessing: true });
      if (!photo?.uri) throw new Error("No se pudo capturar la foto");

      const data = await uploadImage({ uri: photo.uri, endpoint: "/register", fields: { cuil } });
      // Si llega ok, resolvemos
      onRegistered?.(data);
    } catch (e) {
      console.error(e);
      setError(e.message || "Error registrando rostro");
    } finally {
      setLoading(false);
    }
  };

  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.infoText}>Necesitamos permiso para acceder a tu cámara</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Dar permiso</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.buttonGhost, { marginTop: 10 }]} onPress={onCancel}>
          <Text style={styles.buttonGhostText}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <CameraView ref={cameraRef} style={{ flex: 1 }} facing="front" />
      <View style={styles.overlayTop}>
        <Text style={styles.overlayHeading}>Registrar rostro</Text>
        <TextInput
          placeholder="CUIL (sin guiones)"
          value={cuil}
          onChangeText={setCuil}
          style={[styles.input, { width: "100%" }]}
          placeholderTextColor="#ccc"
          keyboardType="number-pad"
        />
        {error ? <Text style={[styles.errorText]}>{error}</Text> : null}
        <TouchableOpacity style={[styles.button, { opacity: loading ? 0.6 : 1 }]} onPress={takeAndSend} disabled={loading || !cuil}>
          {loading ? <ActivityIndicator /> : <Text style={styles.buttonText}>Capturar y registrar</Text>}
        </TouchableOpacity>
        <TouchableOpacity style={[styles.buttonGhost, { marginTop: 10 }]} onPress={onCancel} disabled={loading}>
          <Text style={styles.buttonGhostText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ----- Pantalla: Ingreso por Rostro -----
function FacialLoginScreen({ onSuccess, onCancel }) {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!permission) return;
    if (!permission.granted) requestPermission();
  }, [permission]);

  const takeAndRecognize = async () => {
    try {
      setError("");
      setLoading(true);
      const photo = await cameraRef.current?.takePictureAsync({ quality: 0.6, skipProcessing: true });
      if (!photo?.uri) throw new Error("No se pudo capturar la foto");

      const data = await uploadImage({ uri: photo.uri, endpoint: "/recognize" });
      // Asumimos que si el servidor respondió 200 OK es válido
      onSuccess?.(data);
    } catch (e) {
      console.error(e);
      const msg = e?.status === 401 || e?.status === 404 ? "Rostro no reconocido" : (e.message || "Error de red");
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (!permission) return <View style={styles.container} />;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.infoText}>Necesitamos permiso para acceder a tu cámara</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Dar permiso</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.buttonGhost, { marginTop: 10 }]} onPress={onCancel}>
          <Text style={styles.buttonGhostText}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <CameraView ref={cameraRef} style={{ flex: 1 }} facing="front" />
      <View style={styles.overlayTop}>
        <Text style={styles.overlayHeading}>Ingreso por rostro</Text>
        {error ? <Text style={[styles.errorText]}>{error}</Text> : null}
        <TouchableOpacity style={[styles.button, { opacity: loading ? 0.6 : 1 }]} onPress={takeAndRecognize} disabled={loading}>
          {loading ? <ActivityIndicator /> : <Text style={styles.buttonText}>Capturar e ingresar</Text>}
        </TouchableOpacity>
        <TouchableOpacity style={[styles.buttonGhost, { marginTop: 10 }]} onPress={onCancel} disabled={loading}>
          <Text style={styles.buttonGhostText}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ----- Estilos -----
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 30,
    textShadowColor: "rgba(0, 255, 128, 0.6)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#333",
    padding: 16,
    marginBottom: 15,
    borderRadius: 14,
    backgroundColor: "#1f1f1f",
    color: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
  button: {
    backgroundColor: "#00ff80",
    padding: 16,
    borderRadius: 14,
    width: "100%",
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#00ff80",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 10,
  },
  buttonText: { color: "#000", fontWeight: "700", fontSize: 16 },
  buttonAlt: {
    backgroundColor: "#07a76a",
    padding: 14,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  buttonAltText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  buttonGhost: {
    borderWidth: 1,
    borderColor: "#2f2f2f",
    padding: 14,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
    backgroundColor: "#1b1b1b",
  },
  buttonGhostText: { color: "#ddd", fontWeight: "600" },
  infoText: { color: "#ccc", fontSize: 16, textAlign: "center", marginBottom: 20 },
  errorText: { color: "#ff6b6b", marginBottom: 8, fontWeight: "600" },
  overlayTop: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    alignItems: "center",
    gap: 10,
  },
  overlayHeading: {
    color: "#00ff80",
    fontSize: 20,
    fontWeight: "800",
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
});
