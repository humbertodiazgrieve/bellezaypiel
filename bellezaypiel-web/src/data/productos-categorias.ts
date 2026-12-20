import categoriasData from './productos-categorias.json';
import productosData from './productos.json';

export function getCategoriasConProductos(
  categorias = categoriasData.categorias,
  productos = productosData.productos,
) {
  return categorias.map((categoria) => ({
    ...categoria,
    productos: productos.filter((producto) => producto.categoria === categoria.slug),
  })).filter((categoria) => categoria.productos.length > 0);
}

export type CategoriaConProductos = ReturnType<typeof getCategoriasConProductos>[number];
