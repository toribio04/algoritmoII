using BarberiaAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace BarberiaAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EstadisticasController : ControllerBase
{
    private readonly EstadisticasService _service;

    public EstadisticasController(EstadisticasService service)
    {
        _service = service;
    }

    /// <summary>
    /// Obtiene la cantidad de clientes atendidos por día
    /// </summary>
    [HttpGet("clientes-por-dia")]
    public IActionResult GetClientesPorDia()
    {
        try
        {
            var estadisticas = _service.ObtenerClientesAtendidosPorDia();
            return Ok(estadisticas);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }
}




