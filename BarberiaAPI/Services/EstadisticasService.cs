using BarberiaAPI.Data;
using BarberiaAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace BarberiaAPI.Services;

/// <summary>
/// Servicio para consultas estadísticas
/// </summary>
public class EstadisticasService
{
    private readonly BarberiaDbContext _context;

    public EstadisticasService(BarberiaDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Obtiene la cantidad de clientes atendidos por día
    /// Agrupa por fecha usando GROUP BY
    /// </summary>
    public List<EstadisticaCliente> ObtenerClientesAtendidosPorDia()
    {
        var connection = _context.Database.GetDbConnection();
        connection.Open();
        var command = connection.CreateCommand();
        command.CommandText = @"SELECT DATE(FechaVenta) as Fecha, COUNT(DISTINCT IdCliente) as CantidadClientes 
                               FROM VentaDeServicios 
                               GROUP BY DATE(FechaVenta) 
                               ORDER BY Fecha DESC";
        
        var lista = new List<EstadisticaCliente>();
        using var reader = command.ExecuteReader();
        while (reader.Read())
        {
            lista.Add(new EstadisticaCliente
            {
                Fecha = reader.GetDateTime(0),
                CantidadClientes = reader.GetInt32(1)
            });
        }
        connection.Close();
        return lista;
    }
}
