using BarberiaAPI.Models;
using BarberiaAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace BarberiaAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TiposDeCorteController : ControllerBase
{
    private readonly TiposDeCorteService _service;

    public TiposDeCorteController(TiposDeCorteService service)
    {
        _service = service;
    }

    /// <summary>
    /// Obtiene todos los tipos de corte
    /// </summary>
    [HttpGet]
    public IActionResult GetAll()
    {
        try
        {
            var lista = _service.ObtenerTodos();
            return Ok(lista);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }

    /// <summary>
    /// Obtiene un tipo de corte por ID
    /// </summary>
    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        try
        {
            var tipoDeCorte = _service.ObtenerPorId(id);
            if (tipoDeCorte == null)
                return NotFound();

            return Ok(tipoDeCorte);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { error = ex.Message });
        }
    }

    /// <summary>
    /// Crea un nuevo tipo de corte
    /// </summary>
    [HttpPost]
    public IActionResult Create([FromBody] TipoDeCorte tipoDeCorte)
    {
        try
        {
            var id = _service.Insertar(tipoDeCorte);
            return CreatedAtAction(nameof(GetById), new { id }, new { id });
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    /// <summary>
    /// Actualiza un tipo de corte existente
    /// </summary>
    [HttpPut("{id}")]
    public IActionResult Update(int id, [FromBody] TipoDeCorte tipoDeCorte)
    {
        try
        {
            tipoDeCorte.IdTipoDeCorte = id;
            _service.Actualizar(tipoDeCorte);
            return NoContent();
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    /// <summary>
    /// Elimina un tipo de corte
    /// </summary>
    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        try
        {
            _service.Eliminar(id);
            return NoContent();
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }
}




