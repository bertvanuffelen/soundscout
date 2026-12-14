/** Pagina's [van, tot) voor een sequencelengte en paginagrootte (telefoon, voorstel 7) */
export function stepPages(lengthSteps: number, pageSize: number): Array<readonly [number, number]> {
  const pages: Array<readonly [number, number]> = [];
  for (let from = 0; from < lengthSteps; from += pageSize) {
    pages.push([from, Math.min(lengthSteps, from + pageSize)] as const);
  }
  return pages.length > 0 ? pages : [[0, lengthSteps] as const];
}
