# Bocatos Cafetería: inventario y ventas

Aplicación web para gestionar el inventario de una cafetería: crear, listar, editar y eliminar productos, y registrar ventas que descuentan el stock.

## Tecnologías

| Parte | Tecnologías |
|---|---|
| Frontend | React 19, Vite, Material UI, Redux Toolkit (RTK Query), i18next |
| Backend | Node.js, Express 5, JWT (`jsonwebtoken`), `bcryptjs` |
| Base de datos | SQL Server 2022 |
| Contenedores | Docker Compose: base de datos, backend y frontend (nginx) |

## Instalación con Docker

Solo necesitas Docker Desktop, con los puertos 1433, 3000 y 5173 libres. Desde la raíz del proyecto, en PowerShell:

```powershell
Copy-Item .env.example .env
docker compose up -d --build
```

La primera vez tarda unos minutos. La base de datos se crea sola, con 22 productos y 7 ventas de ejemplo.

Abre <http://localhost:5173> y entra con el usuario de prueba:

- **Usuario:** `admin`
- **Contraseña:** `Bocatos123+`

El archivo `.env.example` funciona tal cual para probar. Si quieres otra clave de base de datos, cámbiala en `.env` **antes** del primer arranque.

Para detener todo: `docker compose down`. Los datos se conservan; `docker compose down -v` los borra.

## Desarrollo local

Requiere también Node.js 22 o superior. La base sigue en Docker, y el backend y el frontend se ejecutan con npm:

```powershell
Copy-Item .env.example .env
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
docker compose up -d db-init
```

En `backend/.env`, pon en `DB_PASSWORD` la misma clave que en `.env`. Después, en dos terminales:

```powershell
cd backend
npm install
npm run dev
```

```powershell
cd frontend
npm install
npm run dev
```

## Copia de la base de datos

- [`backend/DB/db.sql`](backend/DB/db.sql): script con las tablas y los datos. Es el que usa Docker.
- [`backend/DB/bocatos_db.bak`](backend/DB/bocatos_db.bak): copia de seguridad de SQL Server.

No hace falta restaurar la copia para usar la aplicación. Si quieres hacerlo, ten en cuenta que **reemplaza los datos actuales**:

```powershell
docker cp backend/DB/bocatos_db.bak db-sqlserver-bocatos:/var/opt/mssql/data/bocatos_db.bak
docker exec -u root db-sqlserver-bocatos chown mssql /var/opt/mssql/data/bocatos_db.bak
docker cp backend/DB/restaurar.sql db-sqlserver-bocatos:/tmp/restaurar.sql
docker exec db-sqlserver-bocatos bash -c '/opt/mssql-tools18/bin/sqlcmd -C -f 65001 -S localhost -U sa -P $MSSQL_SA_PASSWORD -i /tmp/restaurar.sql'
```

## API

Base: `http://localhost:3000/bocatos`. Todas las rutas, salvo el login, exigen la cabecera `Authorization: Bearer <token>`. El token dura 8 horas.

| Método | Ruta | Descripción | Respuestas |
|---|---|---|---|
| POST | `/auth/login` | Devuelve el token | 200, 400, 401 |
| GET | `/productos` | Lista los productos | 200, 401 |
| GET | `/productos/:id` | Consulta un producto | 200, 400, 401, 404 |
| POST | `/productos` | Crea un producto | 201, 400, 401, 409 |
| PUT | `/productos/:id` | Edita un producto (se envían todos los campos) | 200, 400, 401, 404, 409 |
| DELETE | `/productos/:id` | Elimina un producto | 200, 400, 401, 404, 409 |
| GET | `/ventas` | Lista las ventas | 200, 401 |
| POST | `/ventas` | Registra una venta y descuenta el stock | 201, 400, 401, 404, 409 |

Cualquier ruta responde 500 ante un error interno.

Login:

```json
{ "username": "admin", "password": "Bocatos123+" }
```

Producto:

```json
{
  "name": "Pan",
  "reference": "PAN001",
  "price": 2000,
  "weight": 500,
  "category": "Panadería",
  "stock": 30,
  "createdAt": "2026-12-23"
}
```

Venta:

```json
{ "productId": 1, "quantity": 2 }
```

## Consultas solicitadas

Están en [`backend/DB/consultas.sql`](backend/DB/consultas.sql). `WITH TIES` incluye todos los productos si hay empate.

Producto con más stock:

```sql
SELECT TOP 1 WITH TIES
    Id, Name, Reference, Stock
FROM Products
ORDER BY Stock DESC;
```

Producto más vendido:

```sql
SELECT TOP 1 WITH TIES
    p.Id, p.Name, p.Reference, SUM(s.Quantity) AS TotalSold
FROM Sales s
JOIN Products p ON p.Id = s.ProductId
GROUP BY p.Id, p.Name, p.Reference
ORDER BY SUM(s.Quantity) DESC;
```

Para ejecutarlas:

```powershell
docker cp backend/DB/consultas.sql db-sqlserver-bocatos:/tmp/consultas.sql
docker exec db-sqlserver-bocatos bash -c '/opt/mssql-tools18/bin/sqlcmd -C -f 65001 -W -S localhost -U sa -P $MSSQL_SA_PASSWORD -i /tmp/consultas.sql'
```

## Consideraciones

- **Ventas:** el descuento de stock y el registro se hacen en una transacción. Si no hay stock suficiente, la API responde 409 y no se registra nada, aunque lleguen varias ventas a la vez.
- **Eliminar productos:** un producto con ventas registradas no se puede eliminar.
- **Referencia:** es única para cada producto.
- **Peso:** el enunciado no indica la unidad, así que se usan gramos.
- **Datos:** se guardan en un volumen de Docker. `docker compose down` los conserva y `docker compose down -v` los borra.
- **Puertos:** si el frontend no usa el 5173, define `CORS_ORIGIN` en `backend/.env` con su dirección.

## Estructura

```
backend/
  controllers/   Lógica de login, productos y ventas
  DB/            Conexión, script, copia de seguridad y consultas
  middleware/    Validación del token y de los datos
  routers/       Rutas de la API
  server/        Configuración de Express
frontend/
  src/components/  Tabla, formularios y modales
  src/i18n/        Textos en español e inglés
  src/layout/      Barra superior y menú lateral
  src/store/       Estado global y llamadas a la API
```
