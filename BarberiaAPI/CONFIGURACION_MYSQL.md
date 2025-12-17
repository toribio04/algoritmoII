# Configuración de MySQL

## Cadena de Conexión

La cadena de conexión está configurada en `appsettings.json`:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=barberia;User=root;Password=root;Port=3306;AllowUserVariables=true;UseAffectedRows=false;"
  }
}
```

## ⚠️ IMPORTANTE: Configurar la Contraseña

**Debes cambiar la contraseña en `appsettings.json`** con la contraseña real de tu usuario MySQL root.

### Pasos:

1. Abre `appsettings.json`
2. Busca la línea con `"DefaultConnection"`
3. Cambia `Password=root;` por `Password=TU_CONTRASEÑA_REAL;`

### Ejemplo:

Si tu contraseña es `mipassword123`, la cadena quedaría:
```
"DefaultConnection": "Server=localhost;Database=barberia;User=root;Password=mipassword123;Port=3306;AllowUserVariables=true;UseAffectedRows=false;"
```

## Compatibilidad con caching_sha2_password

La cadena de conexión incluye los parámetros necesarios para compatibilidad con `caching_sha2_password`:
- `AllowUserVariables=true`
- `UseAffectedRows=false`

Si aún tienes problemas de autenticación, puedes:

1. **Verificar el método de autenticación del usuario:**
   ```sql
   SELECT user, host, plugin FROM mysql.user WHERE user='root';
   ```

2. **Si es necesario, cambiar el método de autenticación (solo si tienes permisos):**
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'tu_contraseña';
   FLUSH PRIVILEGES;
   ```

## Verificación

Para verificar que la conexión funciona:

1. Ejecuta `dotnet run` en la carpeta `BarberiaAPI`
2. Si no hay errores de conexión, la configuración es correcta
3. Prueba el endpoint: `POST http://localhost:5000/api/TiposDeCorte`

## Parámetros de la Cadena de Conexión

- **Server**: localhost (servidor MySQL)
- **Database**: barberia (nombre de la base de datos)
- **User**: root (usuario MySQL)
- **Password**: [CONFIGURAR CON TU CONTRASEÑA]
- **Port**: 3306 (puerto por defecto de MySQL)
- **AllowUserVariables**: true (permite variables de usuario)
- **UseAffectedRows**: false (compatibilidad con algunos drivers)



