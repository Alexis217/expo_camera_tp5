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

## Uso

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
5. Durante la subida de datos verás un **spinner de carga** y, en caso de error, un mensaje en pantalla.

## Estructura del proyecto

- `app/index.jsx`: componente principal de la aplicación.

## Recursos útiles

- [Expo Camera](https://docs.expo.dev/versions/latest/sdk/camera/)
- [React Native Animations](https://reactnative.dev/docs/animations)
- [Expo Docs](https://docs.expo.dev/)
- [Expo Go](https://expo.dev/go)
