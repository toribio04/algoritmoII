namespace BarberiaAPI.Models;

/// <summary>
/// Modelo que representa un tipo de corte de cabello
/// </summary>
public class TipoDeCorte
{
    public int IdTipoDeCorte { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public decimal PrecioServicio { get; set; }
}


