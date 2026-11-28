import { perfumes } from "@/data/perfumes";
import { decants } from "@/data/Decants";
import { nombresDestacados } from "@/data/destacados";

export type TipoProducto = "Perfume" | "Decant";

export type Producto = {
  slug: string;
  tipo: TipoProducto;
  nombre: string;
  categoria: string;
  marca: string;
  descripcion: string;
  notas?: string[];
  stock: boolean;
  precio: number;
  imagen: string;
};

export const WHATSAPP_NUMERO = "5491122823596";
export const INSTAGRAM_URL = "https://www.instagram.com/apolo.stylo";

export const CATEGORIAS = ["Árabe", "Diseñador", "Nicho"] as const;

export function crearSlug(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Los nombres vienen en mayúsculas; los mostramos en formato título,
// dejando en mayúsculas siglas y tokens con números (9PM, EDP, 5ML).
const SIGLAS = new Set(["EDP", "EDT", "EDC", "XL", "II", "III", "VS"]);

export function nombreVisible(nombre: string) {
  return nombre
    .split(" ")
    .map((palabra) => {
      const limpia = palabra.toUpperCase();
      if (/\d/.test(palabra) || SIGLAS.has(limpia)) return limpia;
      return palabra.charAt(0).toUpperCase() + palabra.slice(1).toLowerCase();
    })
    .join(" ");
}

function normalizar(
  lista: readonly Omit<Producto, "slug" | "tipo">[],
  tipo: TipoProducto
): Producto[] {
  return lista.map((p) => ({ ...p, tipo, slug: crearSlug(p.nombre) }));
}

export const listaPerfumes: Producto[] = normalizar(perfumes, "Perfume");
export const listaDecants: Producto[] = normalizar(decants, "Decant");
export const todosLosProductos: Producto[] = [...listaPerfumes, ...listaDecants];

export function buscarProducto(slug: string) {
  return todosLosProductos.find((p) => p.slug === slug);
}

// Solo los destacados elegidos que tengan stock.
export const destacados: Producto[] = nombresDestacados.map((nombre) =>
  listaPerfumes.find(
    (p) => p.nombre.toLowerCase() === nombre.toLowerCase() && p.stock
  )
).filter((p): p is Producto => p !== undefined);

export function relacionados(producto: Producto, cantidad = 4) {
  const mismaMarca = todosLosProductos.filter(
    (p) =>
      p.slug !== producto.slug &&
      p.tipo === producto.tipo &&
      p.marca === producto.marca &&
      p.stock
  );
  const mismaCategoria = todosLosProductos.filter(
    (p) =>
      p.slug !== producto.slug &&
      p.tipo === producto.tipo &&
      p.categoria === producto.categoria &&
      p.marca !== producto.marca &&
      p.stock
  );
  return [...mismaMarca, ...mismaCategoria].slice(0, cantidad);
}

// Etiqueta de un decant con su tamaño real, tomado del nombre ("9PM 30ML").
export function etiquetaDecant(producto: Producto) {
  const ml = producto.nombre.match(/\b(\d+)\s?ML\b/i)?.[1];
  return ml ? `Decant ${ml} ml` : "Decant";
}

// Une un perfume con su decant (y viceversa) cuando comparten nombre base.
function nombreBase(nombre: string) {
  return nombre
    .toUpperCase()
    .replace(/\b\d+\s?ML\b/g, "")
    .trim();
}

export function versionAlternativa(producto: Producto) {
  const otroTipo: TipoProducto = producto.tipo === "Perfume" ? "Decant" : "Perfume";
  return todosLosProductos.find(
    (p) =>
      p.tipo === otroTipo &&
      p.marca === producto.marca &&
      nombreBase(p.nombre) === nombreBase(producto.nombre)
  );
}

export function formatoPrecio(precio: number) {
  return `$${precio.toLocaleString("es-AR")}`;
}

export function linkWhatsApp(mensaje: string, numero = WHATSAPP_NUMERO) {
  return `https://wa.me/${numero.replace(/\D/g, "")}?text=${encodeURIComponent(
    mensaje
  )}`;
}

export function mensajeProducto(producto: Producto) {
  const tipo = producto.tipo === "Decant" ? "el decant" : "el perfume";
  return `Buenas, me interesa ${tipo} ${nombreVisible(producto.nombre)} (${formatoPrecio(producto.precio)}).`;
}
