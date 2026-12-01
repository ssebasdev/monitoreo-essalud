# Monitoreo EsSalud

Servicio construido con NestJS que consulta periódicamente la disponibilidad de citas de EsSalud y envía notificaciones por Telegram.

## Cómo funciona

- Cada cinco minutos revisa las solicitudes activas guardadas en la base de datos local.
- Renueva los tokens de acceso vencidos y consulta la disponibilidad de citas en la API de EsSalud.
- Cuando encuentra resultados, envía los detalles a los chats de Telegram configurados y desactiva la solicitud atendida.
- Persiste los datos con SQLite mediante `sql.js` en el archivo local `essalud.db`.

La aplicación expone actualmente `GET /`, que devuelve una respuesta de prueba. No incluye endpoints para registrar pacientes, solicitudes o chats; esos datos deben ser incorporados por un mecanismo local confiable antes de que el proceso programado pueda atenderlos.

## Requisitos

- Node.js compatible con las dependencias del proyecto.
- pnpm.
- Credenciales válidas de Cloudflare Access para el gateway de Telegram.

## Instalación y configuración

```bash
pnpm install
cp .env.example .env
```

Completa en `.env` la URL completa del endpoint del gateway de Telegram y las credenciales de Cloudflare Access:

- `TELEGRAM_GATEWAY_URL`
- `TELEGRAM_CF_ACCESS_CLIENT_ID`
- `TELEGRAM_CF_ACCESS_CLIENT_SECRET`

NestJS carga `.env` automáticamente desde la raíz del proyecto. No se debe subir ese archivo al repositorio:

```bash
pnpm run start:dev
```

En otros entornos, configura esas variables en el entorno del proceso o en el gestor de secretos de la plataforma. No guardes credenciales reales en el repositorio.

## Ejecución

```bash
# Desarrollo
pnpm run start:dev

# Compilación
pnpm run build

# Producción (después de compilar)
pnpm run start:prod
```

## Pruebas y lint

```bash
pnpm run test
pnpm run test:e2e
pnpm run test:cov
pnpm run lint
```

El repositorio todavía no contiene archivos de pruebas; por eso los comandos de Vitest terminan con “No test files found” hasta que se agreguen pruebas.

## Datos y publicación

La base de datos puede contener números de documento, tokens de acceso y renovación, solicitudes de citas e identificadores de chats. Trátala como información sensible: `essalud.db` está excluida por `.gitignore`; no la fuerces al repositorio ni publiques copias de seguridad o volcados con datos reales.

Los archivos `.env` también están excluidos por `.gitignore`. Usa `.env.example` solo como plantilla y deja sus valores sin secretos.

Antes de hacer público el repositorio:

1. Verifica que `essalud.db`, archivos `.env`, respaldos y registros no estén preparados para commit.
2. Revoca y reemplaza cualquier credencial que haya estado escrita en el código o compartida previamente.
3. Revisa los cambios preparados y el historial de Git por si contienen datos sensibles.
4. Define una licencia antes de conceder permisos de reutilización: este proyecto no incluye una licencia.

## Tecnologías

- NestJS y TypeScript
- TypeORM con `sql.js`
- `@nestjs/schedule` para la tarea periódica
- API de EsSalud y gateway de Telegram protegido con Cloudflare Access
