/*
  Achica las fotos en el navegador antes de subirlas. La tienda las sirve tal
  cual (ver next.config.ts), así que lo que se sube es lo que descarga cada
  visitante.
*/
const LADO_MAXIMO = 1200;
const CALIDAD = 0.82;

// Si el navegador no puede procesarla, o ya era liviana, devuelve la original.
export async function optimizarFoto(archivo: File): Promise<Blob> {
  let imagen: ImageBitmap | undefined;
  try {
    // Respeta la rotación con la que el celular guardó la foto.
    imagen = await createImageBitmap(archivo, { imageOrientation: "from-image" });
    const escala = Math.min(1, LADO_MAXIMO / Math.max(imagen.width, imagen.height));
    const lienzo = document.createElement("canvas");
    lienzo.width = Math.max(1, Math.round(imagen.width * escala));
    lienzo.height = Math.max(1, Math.round(imagen.height * escala));
    const ctx = lienzo.getContext("2d");
    if (!ctx) return archivo;
    // JPG no tiene transparencia: sin esto, el fondo quedaría negro.
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, lienzo.width, lienzo.height);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
    const liviana = await new Promise<Blob | null>((listo) =>
      lienzo.toBlob(listo, "image/jpeg", CALIDAD)
    );
    return liviana && liviana.size < archivo.size ? liviana : archivo;
  } catch {
    return archivo;
  } finally {
    imagen?.close();
  }
}
