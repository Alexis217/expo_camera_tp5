# Facial Recognition Login App 👋

Este es un proyecto de [Expo](https://expo.dev) creado con [`create-expo-app`](https://www.npmjs.com/package/create-expo-app), que implementa inicio de sesión mediante **reconocimiento facial** con animaciones interactivas, efectos visuales y conexión a un servicio externo de autenticación.

## Características

- Inicio de sesión mediante **usuario y contraseña**.
- Registro e ingreso mediante **reconocimiento facial**:
  - **Registro facial**: toma de foto + CUIL enviados al endpoint externo `/register`.
  - **Ingreso facial**: validación de foto contra el servicio `/recognize`.
- **Animaciones de interfaz**:
  - Círculo de escaneo que pulsa y brilla.
  - Texto parpadeante durante el escaneo.
  - Botón “respirando” al estilo animado.
- Gestión de **permisos de cámara** con [Expo Camera](https://docs.expo.dev/versions/latest/sdk/camera/).
- **Feedback visual**:
  - Loading spinner mientras se sube la foto.
  - Manejo de errores con mensajes claros.
- **Persistencia local** con `AsyncStorage` para recordar si el usuario ya registró rostro.

---

## Novedades: Gestión de Productos con Escaneo 📦

Se agregó una nueva sección al panel de administración para **gestionar productos** usando la funcionalidad de escaneo (QR / códigos de barras) provista por `expo-camera`.

### Operaciones soportadas

- **Agregar producto**: escaneás un código y se crea un producto en memoria.
- **Modificar producto**: editás el nombre del producto desde un modal.
- **Eliminar producto**: eliminás un producto desde el mismo modal.
- **Listado local**: los productos se almacenan en un array local (no hay servidor/DB).

---

## Instalación

1. Instala las dependencias:

```bash
npm install
npx expo install expo-camera @react-native-async-storage/async-storage
```

2. Inicia la aplicación:

```bash
npx expo start
```

3. Opciones de ejecución:

- [Expo Go](https://expo.dev/go)

---

## Uso general

1. Abre la app y concede permiso para acceder a la cámara.
2. Puedes iniciar sesión de dos maneras:
   - **Clásico**: con usuario y contraseña.
   - **Facial**: con el botón _Ingresar con rostro_.
3. Para registrar rostro:
   - Ingresa tu CUIL.
   - Captura la foto y envíala al servicio.
   - Una vez registrado, quedará guardado en memoria local.
4. Para ingresar con rostro:
   - Captura la foto.
   - El servicio valida tu identidad y accedes al panel si coincide.
5. Para gestionar productos (nuevo):
   - Entrá a **Gestión de Productos** desde el panel.
   - Presioná **Escanear nuevo producto** para abrir la cámara.
   - Apuntá al QR o código de barras. Si es correcto, se agregará automáticamente.
   - Toca un producto en la lista para editar su nombre o eliminarlo.

---

## Estructura del proyecto

- `app/index.jsx`: componente principal de la aplicación.
- `app/ProductManager.js`: nueva sección para escaneo y gestión de productos.

---

## Pruebas y verificación

1. Ejecutá la app en **Expo Go** (móvil real recomendado).
2. Entrá a **Gestión de Productos**.
3. Tocá **Escanear nuevo producto** y apuntá a un QR.
4. Confirmá que aparece el alert de éxito y que el producto queda en la lista.
5. Probá editar el nombre y eliminarlo; verificá los alerts correspondientes.

---

## Recursos útiles

- [Expo Camera - Barcode Scanning](https://docs.expo.dev/versions/latest/sdk/camera/)
- [Expo Camera (general)](https://docs.expo.dev/versions/latest/sdk/camera/)
- [React Native Animations](https://reactnative.dev/docs/animations)
- [Expo Docs](https://docs.expo.dev/)
- [Expo Go](https://expo.dev/go)

---
