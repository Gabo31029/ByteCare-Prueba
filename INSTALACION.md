# Guía de Instalación - RIMAC Vida Continua

## Requisitos Previos

- Node.js 16 o superior
- npm o yarn
- Expo CLI instalado globalmente
- Cuenta de Expo (opcional, para desarrollo)
- iOS Simulator (para Mac) o Android Studio (para desarrollo Android)

## Instalación

### 1. Clonar o descargar el proyecto

```bash
cd rimac-vida-continua
```

### 2. Instalar dependencias

```bash
npm install
```

o

```bash
yarn install
```

### 3. Iniciar el proyecto

```bash
npm start
```

o

```bash
expo start
```

### 4. Ejecutar en dispositivo/emulador

#### iOS (solo en Mac)
```bash
npm run ios
```

#### Android
```bash
npm run android
```

#### Web (para desarrollo)
```bash
npm run web
```

## Estructura del Proyecto

```
rimac-vida-continua/
├── src/
│   ├── components/      # Componentes reutilizables
│   ├── constants/      # Constantes y configuraciones
│   ├── context/        # Context API para estado global
│   ├── hooks/          # Custom hooks
│   ├── navigation/     # Configuración de navegación
│   ├── screens/         # Pantallas de la aplicación
│   ├── services/       # Servicios API y lógica de negocio
│   ├── types/          # TypeScript types
│   └── utils/          # Utilidades y helpers
├── App.tsx             # Componente raíz
├── app.json            # Configuración de Expo
├── package.json        # Dependencias del proyecto
└── tsconfig.json       # Configuración de TypeScript
```

## Configuración

### Variables de Entorno (Opcional)

Crear un archivo `.env` en la raíz del proyecto:

```
API_BASE_URL=https://api-dev.rimac-vida-continua.com
```

### Configuración de Expo

El archivo `app.json` contiene la configuración de Expo. Ajustar según necesidad:
- Nombre de la app
- Bundle identifier
- Iconos y splash screen

## Desarrollo

### Hot Reload

Expo tiene hot reload habilitado por defecto. Los cambios se reflejan automáticamente en el dispositivo/emulador.

### Debugging

- **React Native Debugger**: Herramienta recomendada para debugging
- **Expo DevTools**: Accesible desde el navegador cuando se ejecuta `expo start`
- **Console logs**: Ver en terminal o en Expo Go app

### Estructura de Código

- **Clean Architecture**: Separación de concerns (presentation, domain, data)
- **TypeScript**: Type safety en todo el código
- **Componentes funcionales**: Uso de hooks de React
- **Context API**: Para estado global compartido

## Testing (Futuro)

```bash
npm test
```

## Build para Producción

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

## Notas Importantes

1. **Este es un MVP**: Muchas funcionalidades usan datos mock. En producción se conectarían con APIs reales.

2. **Offline-first**: La app funciona offline usando AsyncStorage. Los datos se sincronizarían cuando hay conexión.

3. **Seguridad**: En producción, implementar:
   - Autenticación real con tokens JWT
   - Encriptación de datos sensibles
   - Validación de inputs
   - Rate limiting

4. **Performance**: Para producción, considerar:
   - Code splitting
   - Lazy loading de pantallas
   - Optimización de imágenes
   - Caching inteligente

## Troubleshooting

### Error: "Unable to resolve module"
```bash
npm install
# o
rm -rf node_modules && npm install
```

### Error: "Metro bundler"
```bash
expo start -c
# Limpia la caché
```

### Error en iOS Simulator
- Asegurarse de tener Xcode instalado
- Ejecutar `sudo xcode-select --switch /Applications/Xcode.app`

### Error en Android
- Asegurarse de tener Android Studio instalado
- Configurar variables de entorno ANDROID_HOME
- Verificar que el emulador esté corriendo

## Recursos

- [Documentación de Expo](https://docs.expo.dev/)
- [Documentación de React Native](https://reactnative.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Soporte

Para preguntas o problemas, contactar al equipo de desarrollo.

