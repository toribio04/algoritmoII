using BarberiaAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace BarberiaAPI.Data;

/// <summary>
/// DbContext para la aplicación Barbería
/// </summary>
public class BarberiaDbContext : DbContext
{
    public BarberiaDbContext(DbContextOptions<BarberiaDbContext> options) : base(options)
    {
    }

    // DbSets para las entidades
    public DbSet<TipoDeCorte> TiposDeCorte { get; set; }
    public DbSet<Cliente> Clientes { get; set; }
    public DbSet<Localidad> Localidades { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configurar TipoDeCorte
        modelBuilder.Entity<TipoDeCorte>(entity =>
        {
            entity.ToTable("TiposDeCorte");
            entity.HasKey(e => e.IdTipoDeCorte);
            entity.Property(e => e.IdTipoDeCorte).HasColumnName("IdTipoDeCorte");
            entity.Property(e => e.Nombre).HasColumnName("TipoDeCorte").IsRequired().HasMaxLength(80);
            entity.Property(e => e.PrecioServicio).HasColumnName("PrecioServicio").HasColumnType("decimal(10,2)").IsRequired();
        });

        // Configurar Cliente
        modelBuilder.Entity<Cliente>(entity =>
        {
            entity.ToTable("Clientes");
            entity.HasKey(e => e.IdCliente);
            entity.Property(e => e.IdCliente).HasColumnName("IdCliente");
            entity.Property(e => e.TipoDoc).HasColumnName("TipoDoc").IsRequired().HasMaxLength(30);
            entity.Property(e => e.Documento).HasColumnName("Documento").IsRequired().HasMaxLength(11);
            entity.Property(e => e.Apellido).HasColumnName("Apellido").IsRequired().HasMaxLength(40);
            entity.Property(e => e.Nombres).HasColumnName("Nombres").IsRequired().HasMaxLength(40);
            entity.Property(e => e.Domicilio).HasColumnName("Domicilio").HasMaxLength(80);
            entity.Property(e => e.IdLocalidad).HasColumnName("IdLocalidad").IsRequired();
            entity.Property(e => e.TelefonoFijo).HasColumnName("TelefonoFijo").HasMaxLength(50);
            entity.Property(e => e.TelefonoCelular).HasColumnName("TelefonoCelular").HasMaxLength(50);
            entity.Property(e => e.Facebook).HasColumnName("Facebook").HasMaxLength(50);
            entity.Property(e => e.Twitter).HasColumnName("Twitter").HasMaxLength(50);
        });

        // Configurar Localidad
        modelBuilder.Entity<Localidad>(entity =>
        {
            entity.ToTable("Localidades");
            entity.HasKey(e => e.IdLocalidad);
            entity.Property(e => e.IdLocalidad).HasColumnName("IdLocalidad");
            entity.Property(e => e.Nombre).HasColumnName("Localidad").IsRequired().HasMaxLength(80);
        });
    }
}

