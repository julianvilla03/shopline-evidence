module.exports = {
  generate(data) {
    const totalVentas = data.ventas.reduce((a, v) => a + v.total, 0);
    const totalProductos = data.inventario.length;
    const totalUsuarios = data.usuarios.length;

    return {
      resumen: "Analítica generada automáticamente por ShopLine SaaS",
      totalVentas,
      totalProductos,
      totalUsuarios,
      topProducto: data.ventas.sort((a, b) => b.total - a.total)[0].producto,
      usuarioMasActivo: data.usuarios.sort((a, b) => b.compras - a.compras)[0].nombre
    };
  }
};
