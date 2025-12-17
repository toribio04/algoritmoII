using BarberiaAPI.Data;
using BarberiaAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace BarberiaAPI.Services;

/// <summary>
/// Servicio para operaciones CRUD de Clientes
/// </summary>
public class ClientesService
{
    private readonly BarberiaDbContext _context;
    private readonly string[] _tiposDocValidos = { "DNI", "CUIT", "CUIL", "PASAPORTE", "CI", "LE", "LC" };

    public ClientesService(BarberiaDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Valida los datos de un Cliente antes de insertar o modificar
    /// </summary>
    private void Validar(Cliente cliente)
    {
        // Validar TipoDoc
        if (!_tiposDocValidos.Contains(cliente.TipoDoc.ToUpper()))
        {
            throw new Exception($"TipoDoc inválido. Debe ser uno de: {string.Join(", ", _tiposDocValidos)}");
        }

        // Validar Documento según TipoDoc
        var tipoDocUpper = cliente.TipoDoc.ToUpper();
        var documentoLimpio = cliente.Documento.Replace("-", "").Replace(".", "").Trim();

        if (tipoDocUpper == "CUIT" || tipoDocUpper == "CUIL")
        {
            if (documentoLimpio.Length != 11 || !documentoLimpio.All(char.IsDigit))
            {
                throw new Exception("Para CUIT o CUIL, el Documento debe tener exactamente 11 dígitos");
            }
        }
        else
        {
            if (documentoLimpio.Length != 7 && documentoLimpio.Length != 8 || !documentoLimpio.All(char.IsDigit))
            {
                throw new Exception("El Documento debe tener 7 u 8 dígitos");
            }
        }

        // Validar que IdLocalidad exista
        var existeLocalidad = _context.Localidades.Any(l => l.IdLocalidad == cliente.IdLocalidad);
        if (!existeLocalidad)
        {
            throw new Exception("La localidad especificada no existe");
        }
    }

    /// <summary>
    /// Obtiene todos los clientes
    /// </summary>
    public List<Cliente> ObtenerTodos()
    {
        return _context.Clientes
            .OrderBy(c => c.Apellido)
            .ThenBy(c => c.Nombres)
            .ToList();
    }

    /// <summary>
    /// Obtiene un cliente por su ID
    /// </summary>
    public Cliente? ObtenerPorId(int id)
    {
        return _context.Clientes
            .FirstOrDefault(c => c.IdCliente == id);
    }

    /// <summary>
    /// Inserta un nuevo cliente
    /// </summary>
    public int Insertar(Cliente cliente)
    {
        Validar(cliente);

        _context.Clientes.Add(cliente);
        _context.SaveChanges();
        return cliente.IdCliente;
    }

    /// <summary>
    /// Actualiza un cliente existente
    /// </summary>
    public void Actualizar(Cliente cliente)
    {
        Validar(cliente);

        var existente = _context.Clientes.Find(cliente.IdCliente);
        if (existente == null)
        {
            throw new Exception("No se encontró el cliente a actualizar");
        }

        existente.TipoDoc = cliente.TipoDoc;
        existente.Documento = cliente.Documento;
        existente.Apellido = cliente.Apellido;
        existente.Nombres = cliente.Nombres;
        existente.Domicilio = cliente.Domicilio;
        existente.IdLocalidad = cliente.IdLocalidad;
        existente.TelefonoFijo = cliente.TelefonoFijo;
        existente.TelefonoCelular = cliente.TelefonoCelular;
        existente.Facebook = cliente.Facebook;
        existente.Twitter = cliente.Twitter;
        _context.SaveChanges();
    }

    /// <summary>
    /// Elimina un cliente por su ID
    /// </summary>
    public void Eliminar(int id)
    {
        var cliente = _context.Clientes.Find(id);
        if (cliente == null)
        {
            throw new Exception("No se encontró el cliente a eliminar");
        }

        _context.Clientes.Remove(cliente);
        _context.SaveChanges();
    }

    /// <summary>
    /// Obtiene todas las localidades para el combo
    /// </summary>
    public List<Localidad> ObtenerLocalidades()
    {
        return _context.Localidades
            .OrderBy(l => l.Nombre)
            .ToList();
    }
}
