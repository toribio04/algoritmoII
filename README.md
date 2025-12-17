# Sistema de Gestión de Barbería

Sistema completo (Backend + Frontend) para gestión de una barbería, desarrollado como examen final.

## Tecnologías Utilizadas

- **Backend**: C# .NET 8.0 con MySQL
- **Frontend**: Angular 17
- **Base de Datos**: MySQL (BdBarberia)

## Estructura del Proyecto

```
algoritmoII/
├── BarberiaAPI/          # Backend .NET
│   ├── Controllers/      # Controladores API
│   ├── Models/           # Modelos de datos
│   ├── Services/         # Lógica de negocio
│   └── Program.cs        # Configuración principal
└── barberia-frontend/    # Frontend Angular
    └── src/
        └── app/
            ├── components/   # Componentes Angular
            ├── models/       # Modelos TypeScript
            └── services/     # Servicios HTTP
```

## Configuración de la Base de Datos

La base de datos **BdBarberia** debe estar creada con las siguientes tablas:

- **Localidades**: IdLocalidad, Localidad
- **Clientes**: IdCliente, TipoDoc, Documento, Apellido, Nombres, Domicilio, IdLocalidad, TelefonoFijo, TelefonoCelular, Facebook, Twitter
- **TiposDeCorte**: IdTipoDeCorte, TipoDeCorte, PrecioServicio
- **VentaDeServicios**: IdVenta, FechaVenta, IdCliente
- **DetalleVentaDeServicios**: IdDetalle, IdVenta, IdTipoDeCorte, Cantidad, Precio

## Configuración del Backend

1. Editar `BarberiaAPI/appsettings.json` y configurar la cadena de conexión:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=BdBarberia;User=root;Password=TU_PASSWORD;Port=3306;"
  }
}
```

2. Instalar dependencias y ejecutar:

```bash
cd BarberiaAPI
dotnet restore
dotnet run
```

El backend estará disponible en `http://localhost:5000`

## Configuración del Frontend

1. Instalar dependencias:

```bash
cd barberia-frontend
npm install
```

2. Ejecutar el servidor de desarrollo:

```bash
ng serve
```

El frontend estará disponible en `http://localhost:4200`

## Funcionalidades Implementadas

### Backend

1. **CRUD de TiposDeCorte**
   - Alta, Baja, Modificación, Listado
   - Validaciones: TipoDeCorte no vacío, PrecioServicio > 0

2. **CRUD de Clientes**
   - Alta, Baja, Modificación, Listado
   - Validaciones:
     - TipoDoc: DNI, CUIT, CUIL, PASAPORTE, CI, LE, LC
     - Documento: 11 dígitos para CUIT/CUIL, 7 u 8 dígitos para otros
     - IdLocalidad debe existir

3. **Estadísticas**
   - Consulta de clientes atendidos por día (GROUP BY FechaVenta)

### Frontend

1. **Formulario CRUD TiposDeCorte**
   - Validaciones en frontend
   - Grilla con acciones Editar/Eliminar

2. **Formulario CRUD Clientes**
   - Combo de Localidades
   - Validaciones iguales al backend
   - Grilla con acciones Editar/Eliminar

3. **Formulario Estadístico**
   - Grilla con Fecha y Cantidad de clientes
   - TextBox con total general

## Endpoints API

### TiposDeCorte
- `GET /api/TiposDeCorte` - Listar todos
- `GET /api/TiposDeCorte/{id}` - Obtener por ID
- `POST /api/TiposDeCorte` - Crear
- `PUT /api/TiposDeCorte/{id}` - Actualizar
- `DELETE /api/TiposDeCorte/{id}` - Eliminar

### Clientes
- `GET /api/Clientes` - Listar todos
- `GET /api/Clientes/{id}` - Obtener por ID
- `GET /api/Clientes/localidades` - Listar localidades
- `POST /api/Clientes` - Crear
- `PUT /api/Clientes/{id}` - Actualizar
- `DELETE /api/Clientes/{id}` - Eliminar

### Estadísticas
- `GET /api/Estadisticas/clientes-por-dia` - Clientes atendidos por día

## Notas Importantes

- El código está diseñado para ser simple y claro, orientado a examen final
- Las validaciones se implementan tanto en backend como frontend
- CORS está configurado para permitir conexiones desde Angular (puerto 4200)
- No se modifican ni crean tablas en la base de datos, solo se consultan las existentes




