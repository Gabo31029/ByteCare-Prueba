# Arquitectura Técnica - RIMAC Vida Continua

## Visión General

RIMAC Vida Continua utiliza una arquitectura serverless en AWS con React Native (Expo) como frontend, diseñada para escalabilidad, seguridad y disponibilidad.

---

## Stack Tecnológico

### Frontend
- **React Native** con **Expo**
- **TypeScript** para type safety
- **React Navigation** para navegación
- **Context API / Redux** para estado global
- **React Hook Form** para formularios
- **AsyncStorage** para almacenamiento offline
- **Expo Notifications** para push notifications
- **Expo Health** para integración con sensores

### Backend
- **AWS Lambda** (Node.js/Python)
- **API Gateway** (REST)
- **DynamoDB** (NoSQL)
- **Aurora Serverless** (SQL)
- **S3** (Storage)
- **Cognito** (Auth)
- **EventBridge** (Eventos)
- **SNS/SES** (Notificaciones)

### Integraciones
- **APIs Rimac** (REST/GraphQL)
- **HL7/FHIR** para interoperabilidad
- **IoT Devices** (Bluetooth/BLE)

---

## Arquitectura de Microservicios

```
┌─────────────────────────────────────────────────────────┐
│              REACT NATIVE APP (Expo)                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐            │
│  │  Profile │  │  Monitor │  │  Coach   │            │
│  └──────────┘  └──────────┘  └──────────┘            │
│                                                         │
│  Offline Storage (AsyncStorage)                        │
│  Sync Queue (Background)                               │
└─────────────────────────────────────────────────────────┘
                        │
                        │ HTTPS/TLS 1.3
                        ▼
┌─────────────────────────────────────────────────────────┐
│              AWS API GATEWAY                            │
│  - Authentication (Cognito)                            │
│  - Rate Limiting                                       │
│  - Request Validation                                  │
│  - CORS                                                │
└─────────────────────────────────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   Lambda     │  │   Lambda     │  │   Lambda     │
│ User Service │  │ Health Data  │  │ Coach Service│
└──────────────┘  └──────────────┘  └──────────────┘
        │               │               │
        ▼               ▼               ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  DynamoDB    │  │  DynamoDB    │  │  EventBridge │
│   Users      │  │ Health Data  │  │  (Events)    │
└──────────────┘  └──────────────┘  └──────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│         INTEGRATION SERVICES (Lambda)                   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐            │
│  │Telemed   │  │ Pharmacy │  │Nutrition │            │
│  └──────────┘  └──────────┘  └──────────┘            │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│              RIMAC APIS (External)                      │
└─────────────────────────────────────────────────────────┘
```

---

## Estructura de Datos

### DynamoDB Tables

#### Users Table
```json
{
  "userId": "string (PK)",
  "email": "string",
  "name": "string",
  "age": "number",
  "chronicCondition": "diabetes|hypertension|both",
  "plan": {
    "dailyObjectives": [],
    "weeklyGoals": [],
    "medicationSchedule": []
  },
  "rimacMemberId": "string",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

#### HealthData Table
```json
{
  "dataId": "string (PK)",
  "userId": "string (GSI)",
  "type": "glucose|bloodPressure|symptom|medication",
  "value": "number|object",
  "timestamp": "timestamp",
  "source": "manual|iot|imported",
  "metadata": {}
}
```

#### Interactions Table
```json
{
  "interactionId": "string (PK)",
  "userId": "string (GSI)",
  "type": "coach|education|notification",
  "content": "string",
  "timestamp": "timestamp",
  "metadata": {}
}
```

#### Achievements Table
```json
{
  "achievementId": "string (PK)",
  "userId": "string (GSI)",
  "type": "adherence|streak|education|wellness",
  "points": "number",
  "unlockedAt": "timestamp"
}
```

### Aurora Serverless (Analytics)

#### Analytics Tables
- `user_analytics`: Agregaciones diarias por usuario
- `risk_events`: Eventos de riesgo detectados
- `benefit_usage`: Uso de beneficios Rimac
- `adherence_stats`: Estadísticas de adherencia

---

## Servicios Lambda

### 1. User Management Service
**Responsabilidades:**
- CRUD de usuarios
- Autenticación y autorización
- Gestión de perfiles
- Creación de planes personalizados

**Endpoints:**
- `POST /users` - Crear usuario
- `GET /users/{userId}` - Obtener perfil
- `PUT /users/{userId}` - Actualizar perfil
- `POST /users/{userId}/plan` - Crear/actualizar plan

### 2. Health Data Service
**Responsabilidades:**
- Procesamiento de datos de salud
- Validación de mediciones
- Cálculo de tendencias
- Detección de patrones anómalos

**Endpoints:**
- `POST /health-data` - Registrar medición
- `GET /health-data/{userId}` - Obtener historial
- `GET /health-data/{userId}/trends` - Análisis de tendencias
- `POST /health-data/batch` - Registro masivo (IoT)

### 3. Coach Service
**Responsabilidades:**
- Lógica del Rimac Coach
- Generación de respuestas contextuales
- Microinteracciones educativas
- Análisis de sentimiento

**Endpoints:**
- `POST /coach/chat` - Enviar mensaje al coach
- `GET /coach/recommendations/{userId}` - Recomendaciones diarias
- `POST /coach/emotional-checkin` - Check-in emocional

### 4. Risk Detection Service
**Responsabilidades:**
- Análisis de patrones de riesgo
- Alertas preventivas
- Derivación automática
- Scoring de riesgo

**Endpoints:**
- `POST /risk/analyze` - Análizar riesgo
- `GET /risk/{userId}/status` - Estado de riesgo actual
- `POST /risk/{userId}/alert` - Generar alerta

### 5. Benefits Recommendation Service
**Responsabilidades:**
- Motor de recomendación de beneficios
- Integración con catálogo Rimac
- Personalización según progreso
- Gestión de descuentos

**Endpoints:**
- `GET /benefits/recommendations/{userId}` - Recomendaciones
- `POST /benefits/redeem` - Canjear beneficio
- `GET /benefits/catalog` - Catálogo disponible

### 6. Notification Service
**Responsabilidades:**
- Envío de notificaciones push
- Recordatorios inteligentes
- Alertas de riesgo
- Mensajes motivacionales

**Endpoints:**
- `POST /notifications/send` - Enviar notificación
- `POST /notifications/schedule` - Programar notificación
- `GET /notifications/{userId}/history` - Historial

---

## Flujo de Datos

### Registro de Medición (Ejemplo: Glucosa)

```
1. Usuario ingresa glucosa en app
   │
   ▼
2. App valida datos localmente
   │
   ▼
3. App guarda en AsyncStorage (offline-first)
   │
   ▼
4. App envía a API Gateway (POST /health-data)
   │
   ▼
5. API Gateway valida y autentica
   │
   ▼
6. Lambda Health Data Service procesa
   │
   ├──► Guarda en DynamoDB
   │
   ├──► Calcula tendencias
   │
   ├──► Evalúa riesgo (Risk Detection Service)
   │
   └──► Publica evento en EventBridge
        │
        ├──► Si riesgo detectado → Notification Service
        │
        └──► Actualiza IBR → User Service
```

### Interacción con Rimac Coach

```
1. Usuario envía mensaje
   │
   ▼
2. Coach Service recibe mensaje
   │
   ├──► Analiza contexto (historial, estado emocional)
   │
   ├──► Genera respuesta (IA/reglas)
   │
   └──► Guarda interacción
        │
        ├──► Si detecta necesidad emocional → Deriva a psicología
        │
        └──► Si detecta riesgo → Alerta Risk Detection
```

---

## Seguridad

### Autenticación y Autorización
- **AWS Cognito** para autenticación
- **JWT tokens** para sesiones
- **MFA** (Multi-Factor Authentication) opcional
- **Biometría** en app (Face ID, Touch ID)

### Encriptación
- **TLS 1.3** para comunicación
- **AES-256** para datos en reposo
- **Encriptación de campos sensibles** en DynamoDB
- **KMS** (Key Management Service) para gestión de claves

### Privacidad y Cumplimiento
- **HIPAA compliance** para datos de salud
- **Anonimización** de datos para análisis
- **Consentimiento explícito** del usuario
- **Derecho al olvido** implementado
- **Auditoría** de accesos a datos

### Roles y Permisos
- **Paciente:** Acceso solo a sus datos
- **Médico:** Acceso a pacientes asignados
- **Administrador:** Acceso completo (con auditoría)
- **Sistema:** Acceso limitado a servicios específicos

---

## Offline-First Architecture

### Estrategia
1. **Almacenamiento local:** AsyncStorage para datos críticos
2. **Queue de sincronización:** Acciones pendientes cuando no hay conexión
3. **Sincronización en background:** Cuando se restaura conexión
4. **Conflict resolution:** Última escritura gana (con timestamp)

### Implementación
```typescript
// Ejemplo de sincronización
class SyncManager {
  async saveHealthData(data) {
    // 1. Guardar localmente
    await AsyncStorage.setItem(`health_${data.id}`, JSON.stringify(data));
    
    // 2. Intentar enviar a servidor
    try {
      await api.post('/health-data', data);
      await AsyncStorage.removeItem(`health_${data.id}`);
    } catch (error) {
      // 3. Si falla, agregar a queue
      await this.addToSyncQueue(data);
    }
  }
  
  async syncPending() {
    const pending = await this.getSyncQueue();
    for (const item of pending) {
      try {
        await api.post('/health-data', item);
        await this.removeFromSyncQueue(item.id);
      } catch (error) {
        // Reintentar más tarde
      }
    }
  }
}
```

---

## Integración con Rimac APIs

### Patrón de Integración
1. **API Gateway interno** para servicios Rimac
2. **Adapter pattern** para normalizar respuestas
3. **Cache** para reducir llamadas
4. **Retry logic** para resiliencia
5. **Circuit breaker** para prevenir cascadas

### Servicios Integrados
- **Telemedicina:** Agendamiento, consultas, historial
- **Farmacia:** Catálogo, descuentos, localización
- **Nutrición:** Programas, consultas, planes
- **Psicología:** Telepsicología, derivaciones
- **Beneficios:** Catálogo, canje, puntos

---

## Monitoreo y Observabilidad

### CloudWatch
- **Logs:** Todas las Lambdas
- **Métricas:** Latencia, errores, throughput
- **Alarmas:** Errores críticos, latencia alta

### X-Ray
- **Tracing:** End-to-end de requests
- **Performance:** Identificación de cuellos de botella

### Custom Metrics
- **IBR promedio** por usuario
- **Adherencia** diaria/semanal
- **Riesgos detectados** por día
- **Uso de beneficios** por tipo

---

## Escalabilidad

### Auto-scaling
- **Lambda:** Escala automáticamente
- **DynamoDB:** On-demand o provisioned capacity
- **Aurora Serverless:** Escala según carga
- **API Gateway:** Sin límites de escalabilidad

### Optimizaciones
- **Caching:** Redis/ElastiCache para datos frecuentes
- **CDN:** CloudFront para contenido estático
- **Batch processing:** Para operaciones masivas
- **Connection pooling:** Para bases de datos

---

## Disaster Recovery

### Backup
- **DynamoDB:** Point-in-time recovery
- **Aurora:** Automated backups diarios
- **S3:** Versionado y cross-region replication

### High Availability
- **Multi-AZ:** Para bases de datos críticas
- **Cross-region:** Para servicios críticos
- **Failover automático:** Con Route 53

---

## Costos Estimados (10,000 usuarios activos)

- **Lambda:** ~$200/mes
- **DynamoDB:** ~$300/mes
- **API Gateway:** ~$50/mes
- **S3:** ~$100/mes
- **Cognito:** ~$50/mes
- **CloudWatch:** ~$100/mes
- **Total:** ~$800/mes = **$0.08 por usuario/mes**

---

## Próximos Pasos Técnicos

1. **Implementar MVP** con servicios core
2. **Integrar con Rimac APIs** (sandbox primero)
3. **Implementar offline-first** completamente
4. **Agregar machine learning** para personalización
5. **Optimizar performance** y costos
6. **Implementar analytics** avanzado

