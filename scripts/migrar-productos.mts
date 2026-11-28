/*
  Migra el catálogo actual (data/*.ts + fotos de public/) a Supabase.

  Uso (desde la raíz del proyecto, con Node 24+):
    node --env-file=.env.local scripts/migrar-productos.mts --dry-run   # solo muestra el plan
    node --env-file=.env.local scripts/migrar-productos.mts             # escribe en Supabase

  Necesita en .env.local:
    NEXT_PUBLIC_SUPABASE_URL
    SUPABASE_SERVICE_ROLE_KEY   (clave secreta: solo en tu máquina, nunca en Vercel ni en git)

  Orden: supabase/schema.sql, este script y después supabase/02-panel.sql.
  Se corre una sola vez: si ya hay productos en Supabase, no hace nada.
*/

import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { createClient } from "@supabase/supabase-js";

import { decants } from "../data/Decants.ts";
import { nombresDestacados } from "../data/destacados.ts";
import { perfumes } from "../data/perfumes.ts";

type Origen = {
  nombre: string;
  categoria: string;
  marca: string;
  descripcion: string;
  notas?: string[];
  stock: boolean;
  precio: number;
  imagen: string;
};

type Presentacion = { ml: number | null; precio: number; stock: number; origen: string };

type ProductoPlan = {
  nombre: string;
  slug: string;
  marca: string;
  categoria: string;
  descripcion: string;
  notas: string[];
  imagenesLocales: string[];
  destacado: boolean;
  orden: number;
  presentaciones: Presentacion[];
};

const SIMULAR = process.argv.includes("--dry-run");
const BUCKET = "productos";

const CATEGORIAS = [
  { nombre: "Árabe", slug: "arabe", orden: 1 },
  { nombre: "Diseñador", slug: "disenador", orden: 2 },
  { nombre: "Nicho", slug: "nicho", orden: 3 },
];

const TIPOS_IMAGEN: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

function crearSlug(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Ruta de la foto en el bucket. Si dos fotos del mismo producto se llaman
// igual (/perfumes/9pm.jpg y /decants/9pm.jpg), la segunda lleva adelante el
// nombre de su carpeta para no pisar a la primera.
function rutaEnBucket(p: ProductoPlan, img: string) {
  const archivo = path.posix.basename(img);
  const primera = p.imagenesLocales.find((i) => path.posix.basename(i) === archivo);
  if (primera === img) return `${p.slug}/${archivo}`;
  const carpeta = path.posix.basename(path.posix.dirname(img)).toLowerCase();
  return `${p.slug}/${carpeta}-${archivo}`;
}

// "AMBER OUD GOLD EDITION 120ML" ->{ base: "AMBER OUD GOLD EDITION", ml: 120 }
function separarMl(nombre: string) {
  const coincidencia = nombre.match(/\s*(\d+)\s*ML\b/i);
  if (!coincidencia) return { base: nombre.trim(), ml: null };
  return {
    base: nombre.replace(coincidencia[0], " ").replace(/\s+/g, " ").trim(),
    ml: Number(coincidencia[1]),
  };
}

// ---------------------------------------------------------------------
// 1. Armar el plan a partir de los archivos de datos
// ---------------------------------------------------------------------

const avisos: string[] = [];
const porClave = new Map<string, ProductoPlan>();
const slugsUsados = new Map<string, string>(); // slug -> clave
const destacadosNorm = new Set(nombresDestacados.map((n) => n.toLowerCase()));

function slugUnico(base: string, marca: string, clave: string) {
  let slug = crearSlug(base);
  const dueño = slugsUsados.get(slug);
  if (dueño && dueño !== clave) slug = `${slug}-${crearSlug(marca)}`;
  slugsUsados.set(slug, clave);
  return slug;
}

function agregar(item: Origen, origen: "perfume" | "decant", orden: number) {
  const { base, ml } = separarMl(item.nombre);
  const clave = `${crearSlug(item.marca)}::${crearSlug(base)}`;
  const presentacion: Presentacion = {
    ml,
    precio: item.precio,
    // Los datos actuales solo dicen si hay o no hay stock.
    stock: item.stock ? 1 : 0,
    origen: `${origen}: ${item.nombre}`,
  };

  const existente = porClave.get(clave);
  if (existente) {
    const repetida = existente.presentaciones.find((p) => p.ml === ml);
    if (repetida) {
      avisos.push(
        `"${item.nombre}" (${item.marca}) repite ${ml ?? "sin ml"} con "${repetida.origen}". Se omite; revisalo a mano.`
      );
      return;
    }
    existente.presentaciones.push(presentacion);
    if (!existente.imagenesLocales.includes(item.imagen)) {
      existente.imagenesLocales.push(item.imagen);
    }
    if (!existente.notas.length && item.notas?.length) existente.notas = item.notas;
    return;
  }

  porClave.set(clave, {
    nombre: base,
    slug: slugUnico(base, item.marca, clave),
    marca: item.marca.trim(),
    categoria: item.categoria,
    descripcion: item.descripcion,
    notas: item.notas ?? [],
    imagenesLocales: [item.imagen],
    destacado:
      origen === "perfume" && destacadosNorm.has(item.nombre.toLowerCase()),
    orden,
    presentaciones: [presentacion],
  });
}

(perfumes as Origen[]).forEach((p, i) => agregar(p, "perfume", i));
// Los decants sin perfume equivalente quedan como producto propio, al final.
(decants as Origen[]).forEach((d, i) => agregar(d, "decant", 1000 + i));

const plan = [...porClave.values()].sort((a, b) => a.orden - b.orden);
const marcas = [...new Set(plan.map((p) => p.marca))].sort((a, b) =>
  a.localeCompare(b, "es")
);

for (const p of plan) {
  if (!CATEGORIAS.some((c) => c.nombre === p.categoria)) {
    avisos.push(`"${p.nombre}" tiene una categoría desconocida: "${p.categoria}".`);
  }
  for (const img of p.imagenesLocales) {
    if (!existsSync(path.join("public", img))) {
      avisos.push(`Falta la foto ${img} de "${p.nombre}"; se migra sin ella.`);
    }
  }
}

// Control: ninguna foto puede terminar pisando a otra en el bucket.
const rutas = plan.flatMap((p) =>
  p.imagenesLocales
    .filter((img) => existsSync(path.join("public", img)))
    .map((img) => rutaEnBucket(p, img))
);
if (new Set(rutas).size !== rutas.length) {
  console.error("\nHay fotos con la misma ruta de destino. No se migra nada.\n");
  process.exit(1);
}

// ---------------------------------------------------------------------
// 2. Resumen
// ---------------------------------------------------------------------

const conDecant = plan.filter(
  (p) => p.presentaciones.length > 1 && p.presentaciones.some((x) => x.ml === 5)
).length;

console.log(`\nPlan de migración${SIMULAR ? " (simulación, no se escribe nada)" : ""}`);
console.log(`  Categorías:     ${CATEGORIAS.length}`);
console.log(`  Marcas:         ${marcas.length}`);
console.log(`  Productos:      ${plan.length}`);
console.log(`  Presentaciones: ${plan.reduce((n, p) => n + p.presentaciones.length, 0)}`);
console.log(`  Productos con frasco + decant 5 ml: ${conDecant}`);
console.log(`  Destacados:     ${plan.filter((p) => p.destacado).length}`);
console.log(`  Fotos:          ${rutas.length}`);

if (SIMULAR) {
  console.log("\nProductos:");
  for (const p of plan) {
    const pres = p.presentaciones
      .map((x) => `${x.ml ? `${x.ml}ml` : "frasco"} $${x.precio}${x.stock ? "" : " (sin stock)"}`)
      .join(" | ");
    console.log(`  - ${p.slug}  [${p.marca} / ${p.categoria}]  ${pres}`);
  }
}

if (avisos.length) {
  console.log("\nAvisos:");
  avisos.forEach((a) => console.log(`  ! ${a}`));
}

if (SIMULAR) {
  console.log("\nSin cambios. Corré sin --dry-run para migrar.\n");
  process.exit(0);
}

// ---------------------------------------------------------------------
// 3. Escribir en Supabase
// ---------------------------------------------------------------------

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const claveServicio = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !claveServicio) {
  console.error(
    "\nFaltan NEXT_PUBLIC_SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en .env.local.\n"
  );
  process.exit(1);
}

// La service role ignora RLS: este script solo corre en tu máquina.
const supabase = createClient(url, claveServicio, {
  auth: { persistSession: false, autoRefreshToken: false },
});

function fallar(paso: string, error: { message: string } | null) {
  if (!error) return;
  console.error(`\nError en ${paso}: ${error.message}\n`);
  process.exit(1);
}

// La migración se hace una sola vez: con productos cargados pisaría lo que se
// haya editado en el panel.
const { count: yaCargados, error: errCuenta } = await supabase
  .from("productos")
  .select("id", { count: "exact", head: true });
fallar("revisar productos", errCuenta);
if (yaCargados) {
  console.error(
    `\nYa hay ${yaCargados} productos en Supabase. No se migra nada: editalos desde /admin.\n`
  );
  process.exit(1);
}

console.log("\nMigrando...");

// Categorías
const { data: cats, error: errCats } = await supabase
  .from("categorias")
  .upsert(CATEGORIAS, { onConflict: "slug" })
  .select("id, nombre");
fallar("categorías", errCats);
const idCategoria = new Map(cats!.map((c) => [c.nombre, c.id]));

// Marcas
const { data: filasMarcas, error: errMarcas } = await supabase
  .from("marcas")
  .upsert(
    marcas.map((nombre, i) => ({ nombre, slug: crearSlug(nombre), orden: i + 1 })),
    { onConflict: "slug" }
  )
  .select("id, nombre");
fallar("marcas", errMarcas);
const idMarca = new Map(filasMarcas!.map((m) => [m.nombre, m.id]));

// Fotos -> Storage
const urlPorImagen = new Map<string, string>();
let subidas = 0;
for (const p of plan) {
  for (const img of p.imagenesLocales) {
    if (urlPorImagen.has(img)) continue;
    const local = path.join("public", img);
    if (!existsSync(local)) continue;

    const ext = path.extname(img).toLowerCase();
    const destino = rutaEnBucket(p, img);
    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(destino, await readFile(local), {
        contentType: TIPOS_IMAGEN[ext] ?? "application/octet-stream",
        upsert: true,
      });
    fallar(`subir ${img}`, error);
    urlPorImagen.set(img, supabase.storage.from(BUCKET).getPublicUrl(destino).data.publicUrl);
    subidas++;
  }
}
console.log(`  Fotos subidas: ${subidas}`);

// Productos
const { data: filasProductos, error: errProductos } = await supabase
  .from("productos")
  .upsert(
    plan.map((p) => ({
      nombre: p.nombre,
      slug: p.slug,
      marca_id: idMarca.get(p.marca),
      categoria_id: idCategoria.get(p.categoria) ?? null,
      descripcion: p.descripcion,
      notas: p.notas,
      imagenes: p.imagenesLocales
        .map((img) => urlPorImagen.get(img))
        .filter((u): u is string => Boolean(u)),
      destacado: p.destacado,
      activo: true,
      orden: p.orden,
    })),
    { onConflict: "slug" }
  )
  .select("id, slug");
fallar("productos", errProductos);
const idProducto = new Map(filasProductos!.map((p) => [p.slug, p.id]));
console.log(`  Productos: ${filasProductos!.length}`);

// Presentaciones: se reemplazan las de los productos migrados
const ids = [...idProducto.values()];
const { error: errBorrar } = await supabase
  .from("presentaciones")
  .delete()
  .in("producto_id", ids);
fallar("limpiar presentaciones", errBorrar);

const { error: errPres, count } = await supabase.from("presentaciones").insert(
  plan.flatMap((p) =>
    p.presentaciones.map((x) => ({
      producto_id: idProducto.get(p.slug),
      ml: x.ml,
      precio: x.precio,
      stock: x.stock,
    }))
  ),
  { count: "exact" }
);
fallar("presentaciones", errPres);
console.log(`  Presentaciones: ${count}`);

console.log("\nListo.\n");
