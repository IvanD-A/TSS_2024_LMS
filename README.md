# TSS LMS

Plataforma de aprendizaje con un frontend React y una API Node.js/Express que usa MySQL.

## Requisitos

- Node.js y npm
- Docker con Docker Compose
- DBeaver Community (opcional, para explorar la base de datos con interfaz gráfica)

## Arrancar el proyecto en local

### 1. Configurar la base de datos

Abre una terminal en `TSS_LMS_BE` y crea tu archivo local de configuración:

```bash
cd TSS_LMS_BE
cp .env.example .env
```

Edita `.env` y cambia `DB_PASSWORD` y `DB_ROOT_PASSWORD` por contraseñas propias. Ese archivo está ignorado por Git: no lo subas ni compartas.
`DB_ALLOW_PUBLIC_KEY_RETRIEVAL=true` es para conectarse al MySQL local en `127.0.0.1`; no lo uses para una base remota. Para una base alojada, configura TLS según el proveedor y deja esa opción desactivada.

Arranca MySQL:

```bash
docker compose up -d
docker compose ps
```

Espera hasta que el servicio `mysql` aparezca como `healthy`. Docker crea las tablas desde `database/schema.sql` la primera vez que inicializa el volumen.

### 2. Conectar DBeaver

En DBeaver, crea una conexión **MySQL** e ingresa estos datos:

| Campo | Valor |
| --- | --- |
| Host | `127.0.0.1` |
| Port | `3307` |
| Database | `tss_lms` |
| Username | `tss_lms` |
| Password | El valor de `DB_PASSWORD` en `.env` |

Usa **Test Connection** y luego expande `tss_lms > Tables` para ver las tablas. Si DBeaver ofrece descargar el driver de MySQL, acepta.

### 3. Arrancar la API

En otra terminal:

```bash
cd TSS_LMS_BE
npm ci
npm start
```

La API escucha en `http://localhost:3001`. Comprueba API y base de datos con:

```bash
curl http://localhost:3001/api/health
```

La respuesta esperada es `{"status":"ok","database":"connected"}`.

### 4. Arrancar el frontend

En otra terminal:

```bash
cd TSS_LMS_FE
npm ci
npm start
```

Abre `http://localhost:3000`.

## Datos y seguridad

- `docker compose down` detiene MySQL, pero conserva los datos en el volumen `mysql_data`.
- El archivo SQL inicial solo se ejecuta cuando MySQL crea ese volumen por primera vez.
- El backend anterior tenía credenciales de una base remota escritas en el código. Ya no se usan aquí; considera esa contraseña expuesta y cámbiala o revócala en el proveedor anterior. No la reutilices.
- La base nueva empieza vacía; registra una cuenta desde la aplicación para probarla.
