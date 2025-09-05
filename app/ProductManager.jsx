import { CameraView } from "expo-camera";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function ProductManager({ onBack }) {
  const [products, setProducts] = useState([]);
  const [scanning, setScanning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [editName, setEditName] = useState("");

  const handleBarCodeScanned = ({ type, data }) => {
    setScanning(false);
    setLoading(true);

    // Simulamos demora
    setTimeout(() => {
      setLoading(false);
      if (!data) {
        Alert.alert("Error ❌", "No se pudo leer el código.");
        return;
      }
      // Ver si ya existe
      const exists = products.find((p) => p.code === data);
      if (exists) {
        Alert.alert("Atención", "El producto ya está registrado.");
      } else {
        const newProduct = {
          code: data,
          name: `Producto ${products.length + 1}`,
        };
        setProducts([...products, newProduct]);
        Alert.alert("Éxito ✅", "Producto agregado correctamente.");
      }
    }, 1200);
  };

  const updateProduct = () => {
    if (!editName.trim()) {
      Alert.alert("Error ❌", "El nombre no puede estar vacío.");
      return;
    }
    setProducts((prev) =>
      prev.map((p) =>
        p.code === selected.code ? { ...p, name: editName } : p
      )
    );
    Alert.alert("Éxito ✅", "Producto modificado.");
    setSelected(null);
  };

  const deleteProduct = () => {
    setProducts((prev) => prev.filter((p) => p.code !== selected.code));
    Alert.alert("Éxito ✅", "Producto eliminado.");
    setSelected(null);
  };

  return (
    <View style={styles.container}>
      {scanning ? (
        <CameraView
          style={{ flex: 1 }}
          onBarcodeScanned={handleBarCodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ["qr", "ean13", "ean8", "code128"],
          }}
        />
      ) : (
        <>
          <Text style={styles.title}>📦 Gestión de Productos</Text>

          {loading && <ActivityIndicator size="large" color="#4f46e5" />}

          <FlatList
            data={products}
            keyExtractor={(item) => item.code}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.item}
                onPress={() => {
                  setSelected(item);
                  setEditName(item.name);
                }}
              >
                <Text style={styles.itemText}>
                  {item.name} ({item.code})
                </Text>
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <Text style={styles.empty}>No hay productos aún.</Text>
            }
          />

          <TouchableOpacity
            style={styles.button}
            onPress={() => setScanning(true)}
          >
            <Text style={styles.buttonText}>➕ Escanear nuevo producto</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonGhost} onPress={onBack}>
            <Text style={styles.buttonGhostText}>⬅ Volver al panel</Text>
          </TouchableOpacity>
        </>
      )}

      {/* Modal para editar/eliminar */}
      <Modal visible={!!selected} transparent animationType="slide">
        <View style={styles.modalBg}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Editar producto</Text>
            <TextInput
              style={styles.input}
              value={editName}
              onChangeText={setEditName}
              placeholder="Nombre del producto"
            />
            <TouchableOpacity style={styles.button} onPress={updateProduct}>
              <Text style={styles.buttonText}>💾 Guardar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#dc2626" }]}
              onPress={deleteProduct}
            >
              <Text style={styles.buttonText}>🗑 Eliminar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.buttonGhost}
              onPress={() => setSelected(null)}
            >
              <Text style={styles.buttonGhostText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9fafb" },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: "#111827",
  },
  item: {
    padding: 15,
    backgroundColor: "#e0e7ff",
    borderRadius: 12,
    marginVertical: 6,
  },
  itemText: { fontSize: 16, color: "#1e3a8a" },
  empty: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: 20,
  },
  button: {
    backgroundColor: "#4f46e5",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 16, textAlign: "center" },
  buttonGhost: {
    padding: 15,
    marginTop: 10,
  },
  buttonGhostText: {
    fontSize: 16,
    textAlign: "center",
    color: "#4f46e5",
  },
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    width: "85%",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
  },
});
