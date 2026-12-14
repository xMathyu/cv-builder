/**
 * URL legible para mostrar como texto: sin protocolo, `www.` ni barra final
 * (`https://www.example.com/en/` → `example.com/en`).
 *
 * Los filtros ATS y las IA que leen el CV extraen sólo el texto visible del
 * PDF, no el destino de los enlaces: un botón que dice "Live Demo" les oculta
 * la URL. Mostrar el dominio la deja en el texto.
 */
export const displayUrl = (url: string): string => {
  try {
    const { hostname, pathname, search } = new URL(url);
    const host = hostname.replace(/^www\./, "");
    const path = `${pathname}${search}`.replace(/\/$/, "");
    return host + path;
  } catch {
    return url;
  }
};
