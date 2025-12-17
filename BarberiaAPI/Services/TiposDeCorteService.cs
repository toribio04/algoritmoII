using BarberiaAPI.Data;
using BarberiaAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace BarberiaAPI.Services;

/// <summary>
/// Servicio para operaciones CRUD de TiposDeCorte
/// </summary>
public class TiposDeCorteService
{
    private readonly BarberiaDbContext _context;

    public TiposDeCorteService(BarberiaDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Valida los datos de un TipoDeCorte antes de insertar o modificar
    /// </summary>
    private void Validar(TipoDeCorte tipoDeCorte)
    {
        if (string.IsNullOrWhiteSpace(tipoDeCorte.Nombre))
        {
            throw new Exception("El campo Nombre no puede estar vacío");
        }

        if (tipoDeCorte.PrecioServicio <= 0)
        {
            throw new Exception("El PrecioServicio debe ser mayor a 0");
        }
    }

    /// <summary>
    /// Obtiene todos los tipos de corte
    /// </summary>
    public List<TipoDeCorte> ObtenerTodos()
    {
        return _context.TiposDeCorte
            .OrderBy(t => t.Nombre)
            .ToList();
    }

    /// <summary>
    /// Obtiene un tipo de corte por su ID
    /// </summary>
    public TipoDeCorte? ObtenerPorId(int id)
    {
        return _context.TiposDeCorte
            .FirstOrDefault(t => t.IdTipoDeCorte == id);
    }

    /// <summary>
    /// Inserta un nuevo tipo de corte
    /// </summary>
    public int Insertar(TipoDeCorte tipoDeCorte)
    {
        Validar(tipoDeCorte);

        _context.TiposDeCorte.Add(tipoDeCorte);
        _context.SaveChanges();
        return tipoDeCorte.IdTipoDeCorte;
    }

    /// <summary>
    /// Actualiza un tipo de corte existente
    /// </summary>
    public void Actualizar(TipoDeCorte tipoDeCorte)
    {
        Validar(tipoDeCorte);

        var existente = _context.TiposDeCorte.Find(tipoDeCorte.IdTipoDeCorte);
        if (existente == null)
        {
            throw new Exception("No se encontró el tipo de corte a actualizar");
        }

        existente.Nombre = tipoDeCorte.Nombre;
        existente.PrecioServicio = tipoDeCorte.PrecioServicio;
        _context.SaveChanges();
    }

    /// <summary>
    /// Elimina un tipo de corte por su ID
    /// </summary>
    public void Eliminar(int id)
    {
        var tipoDeCorte = _context.TiposDeCorte.Find(id);
        if (tipoDeCorte == null)
        {
            throw new Exception("No se encontró el tipo de corte a eliminar");
        }

        _context.TiposDeCorte.Remove(tipoDeCorte);
        _context.SaveChanges();
    }
}
