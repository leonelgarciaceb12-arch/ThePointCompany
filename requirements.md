# Requisitos del sistema administrativo

## Propósito y reglas vigentes

The Point Company es una aplicación interna, compartida y adaptable a teléfonos y computadoras para gestionar inventario, ventas, clientes y finanzas. Las vistas requieren sesión y deben conservar los datos e historiales existentes. Las métricas tienen que derivarse de los registros reales: no completar costos faltantes con estimaciones ni alterar ventas, stock o saldos para mostrar un resumen.

## Resumen: capital de inventario por rubro

- Mostrar la valorización del inventario activo agrupada por el rubro/categoría registrado en cada producto.
- Valorar el stock actual al costo unitario de compra guardado en el producto: unidades disponibles × costo unitario. La base monetaria sigue la convención existente del sistema (USD).
- Mostrar por rubro el capital valorizado y su porcentaje respecto del capital total que sí tiene costo registrado. Ordenar los rubros de mayor a menor capital.
- Es una foto del stock actual y no debe variar al cambiar el filtro de período de ventas del Resumen.
- Los productos con stock positivo y costo cero/no informado no se deben valorar ni repartir proporcionalmente como si su costo fuera conocido. Informar por separado las unidades/productos sin costo registrado y aclarar que la proporción se calcula sobre el capital valorizado.
- No modificar el cálculo existente del KPI de inventario, las categorías ni los costos. No se requiere escritura, migración ni cambio de datos.

## Clientes: acceso al historial de compras

- La búsqueda actual de clientes debe seguir filtrando por nombre y teléfono.
- En la columna **Compras**, ofrecer un botón claro para abrir el historial del cliente encontrado; el botón debe indicar el número de operaciones visibles.
- El historial muestra las ventas asociadas a ese cliente, excluye las anuladas y ordena desde la más reciente. Mantiene visibles los estados pagada/pendiente.
- Cada compra muestra fecha, total, estado e ítems registrados con nombre/descripción, variante cuando exista y cantidad.
- Si no hay compras, explicar el estado vacío sin ocultar ni modificar al cliente.
- La interacción es de solo lectura, accesible y utilizable en móvil; no crea ventas ni modifica stock.

## Alcance y compatibilidad

Las dos mejoras reutilizan los datos protegidos que ya consume la aplicación y conservan el diseño de panel grafito existente. No se agregan inventario minorista, catálogo público, compras a proveedores ni cambios de autenticación; la tienda minorista permanece cancelada.