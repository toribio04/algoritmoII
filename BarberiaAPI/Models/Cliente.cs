namespace BarberiaAPI.Models;

/// <summary>
/// Modelo que representa un cliente
/// </summary>
public class Cliente
{
    public int IdCliente { get; set; }
    public string TipoDoc { get; set; } = string.Empty;
    public string Documento { get; set; } = string.Empty;
    public string Apellido { get; set; } = string.Empty;
    public string Nombres { get; set; } = string.Empty;
    public string? Domicilio { get; set; }
    public int IdLocalidad { get; set; }
    public string? TelefonoFijo { get; set; }
    public string? TelefonoCelular { get; set; }
    public string? Facebook { get; set; }
    public string? Twitter { get; set; }
}




