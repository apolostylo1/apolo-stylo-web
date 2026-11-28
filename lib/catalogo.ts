/*
  Tipos y ayudas del catálogo. Sin acceso a datos: se puede usar en el
  navegador. Los datos se leen en lib/datos.ts.
*/

export type TipoPresentacion = "frasco" | "decant";

export type Presentacion = {
  id: string;
  tipo: TipoPresentacion;
  ml: number | null;
  precio: number;
  stock: boolean;
  imagen: string;
};

export type Producto = {
  slug: string;
  nombre: string;
  marca: string;
  categoria: string;
  descripcion: string;
  notas: string[];
  imagenes: string[];
  destacado: boolean;
  presentaciones: Presentacion[];
};

/* Lo que muestra una tarjeta: un producto visto como frasco o como decant. */
export type Articulo = {
  slug: string;
  href: string;
  nombre: string;
  marca: string;
  categoria: string;
  notas: string[];
  imagen: string;
  precio: number;
  // Hay más de un precio: se muestra "Desde".
  desde: boolean;
  stock: boolean;
  etiqueta: string;
  tipo: TipoPresentacion;
};

export type Promocion = {
  id: string;
  nombre: string;
  marca: string;
  descripcion: string;
  precio: number;
  precioPromo: number;
  imagen: string;
};

export const WHATSAPP_NUMERO = "5491122823596";
export const INSTAGRAM_URL = "https://www.instagram.com/apolo.stylo";

export function crearSlug(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Los nombres cargados todo en mayúsculas se muestran en formato título,
// dejando en mayúsculas siglas y tokens con números (9PM, EDP, 100ML). Los que
// ya vienen escritos con minúsculas se respetan tal cual.
const SIGLAS = new Set(["EDP", "EDT", "EDC", "XL", "II", "III", "VS"]);

export function nombreVisible(nombre: string) {
  if (nombre !== nombre.toUpperCase()) return nombre;
  return nombre
    .split(" ")
    .map((palabra) =>
      /\d/.test(palabra) || SIGLAS.has(palabra)
        ? palabra
        : palabra.charAt(0) + palabra.slice(1).toLowerCase()
    )
    .join(" ");
}

export function etiquetaPresentacion({ tipo, ml }: Pick<Presentacion, "tipo" | "ml">) {
  return `${tipo === "decant" ? "Decant" : "Frasco"}${ml ? ` ${ml} ml` : ""}`;
}

// Identifica una presentación en el link: /perfume/9pm#decant-30
export function clavePresentacion({ tipo, ml }: Pick<Presentacion, "tipo" | "ml">) {
  return ml ? `${tipo}-${ml}` : tipo;
}

// La que se muestra al abrir la ficha: la primera con stock (frascos antes).
export function presentacionInicial(producto: Producto) {
  return producto.presentaciones.find((p) => p.stock) ?? producto.presentaciones[0];
}

export function comoArticulo(producto: Producto, tipo: TipoPresentacion): Articulo | null {
  const todas = producto.presentaciones.filter((p) => p.tipo === tipo);
  if (!todas.length) return null;
  const conStock = todas.filter((p) => p.stock);
  const opciones = conStock.length ? conStock : todas;
  const base = opciones.reduce((a, b) => (b.precio < a.precio ? b : a));
  const tamanios = todas.flatMap((p) => (p.ml ? [p.ml] : []));

  return {
    slug: producto.slug,
    href: `/perfume/${producto.slug}#${clavePresentacion(base)}`,
    nombre: producto.nombre,
    marca: producto.marca,
    categoria: producto.categoria,
    notas: producto.notas,
    imagen: base.imagen,
    precio: base.precio,
    desde: opciones.some((p) => p.precio !== base.precio),
    stock: conStock.length > 0,
    etiqueta:
      tipo === "decant" && tamanios.length
        ? `${tamanios.length > 1 ? "Decants" : "Decant"} ${tamanios.join(" y ")} ml`
        : etiquetaPresentacion(base),
    tipo,
  };
}

export function comoArticulos(productos: Producto[], tipo: TipoPresentacion): Articulo[] {
  return productos.flatMap((p) => comoArticulo(p, tipo) ?? []);
}

// Como frasco si tiene; si no, como decant.
export function articuloPrincipal(producto: Producto) {
  return comoArticulo(producto, "frasco") ?? comoArticulo(producto, "decant");
}

export function relacionados(producto: Producto, todos: Producto[], cantidad = 4): Articulo[] {
  const otros = todos.filter((p) => p.slug !== producto.slug);
  const mismaMarca = otros.filter((p) => p.marca === producto.marca);
  const mismaCategoria = otros.filter(
    (p) => p.marca !== producto.marca && p.categoria === producto.categoria
  );
  return [...mismaMarca, ...mismaCategoria]
    .flatMap((p) => articuloPrincipal(p) ?? [])
    .filter((a) => a.stock)
    .slice(0, cantidad);
}

export function formatoPrecio(precio: number) {
  return `$${precio.toLocaleString("es-AR")}`;
}

export function linkWhatsApp(mensaje: string) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

export function mensajeConsulta(nombre: string, etiqueta: string, precio: number) {
  return `Buenas, me interesa ${nombreVisible(nombre)}, ${etiqueta.toLowerCase()} (${formatoPrecio(precio)}).`;
}
