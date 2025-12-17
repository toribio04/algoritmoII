# Instrucciones de Instalación y Ejecución

## Requisitos Previos

1. **.NET SDK 8.0** o superior
2. **Node.js** (versión 18 o superior) y **npm**
3. **Angular CLI**: `npm install -g @angular/cli`
4. **MySQL** con la base de datos `BdBarberia` creada

## Configuración de la Base de Datos

Asegúrate de que la base de datos `BdBarberia` esté creada con las tablas:
- Localidades
- Clientes
- TiposDeCorte
- VentaDeServicios
- DetalleVentaDeServicios

## Configuración del Backend

1. Abre `BarberiaAPI/appsettings.json`
2. Modifica la cadena de conexión con tus credenciales de MySQL:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=BdBarberia;User=root;Password=TU_PASSWORD;Port=3306;"
  }
}
```

3. Abre una terminal en la carpeta `BarberiaAPI`
4. Restaura las dependencias:
```bash
dotnet restore
```

5. Ejecuta el backend:
```bash
dotnet run
```

El backend estará disponible en `http://localhost:5000`

## Configuración del Frontend

1. Abre una terminal en la carpeta `barberia-frontend`
2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta el frontend:
```bash
ng serve
```

El frontend estará disponible en `http://localhost:4200`

## Estructura del Código

### Backend (C# .NET)

- **Controllers/**: Controladores API REST
  - `TiposDeCorteController.cs`: CRUD de tipos de corte
  - `ClientesController.cs`: CRUD de clientes
  - `EstadisticasController.cs`: Consultas estadísticas

- **Services/**: Lógica de negocio
  - `DatabaseService.cs`: Manejo de conexión MySQL
  - `TiposDeCorteService.cs`: Lógica CRUD de tipos de corte
  - `ClientesService.cs`: Lógica CRUD de clientes con validaciones
  - `EstadisticasService.cs`: Consultas estadísticas

- **Models/**: Modelos de datos
  - `TipoDeCorte.cs`
  - `Cliente.cs`
  - `Localidad.cs`
  - `EstadisticaCliente.cs`

### Frontend (Angular)

- **components/**: Componentes de la interfaz
  - `tipos-corte/`: Formulario CRUD de tipos de corte
  - `clientes/`: Formulario CRUD de clientes
  - `estadisticas/`: Vista de estadísticas

- **services/**: Servicios HTTP para comunicación con el backend
  - `tipos-corte.service.ts`
  - `clientes.service.ts`
  - `estadisticas.service.ts`

- **models/**: Interfaces TypeScript
  - `tipo-de-corte.model.ts`
  - `cliente.model.ts`
  - `estadistica.model.ts`

## Validaciones Implementadas

### TiposDeCorte
- TipoDeCorte no puede estar vacío
- PrecioServicio debe ser mayor a 0

### Clientes
- TipoDoc debe ser: DNI, CUIT, CUIL, PASAPORTE, CI, LE, LC
- Documento: 11 dígitos para CUIT/CUIL, 7 u 8 dígitos para otros
- IdLocalidad debe existir en la tabla Localidades

## Notas Importantes

- El código está diseñado para ser simple y claro, orientado a examen final
- Las validaciones se implementan tanto en backend como frontend
- CORS está configurado para permitir conexiones desde Angular
- No se modifican ni crean tablas en la base de datos




