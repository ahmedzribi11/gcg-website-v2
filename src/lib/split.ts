/**
 * Découpe un titre en mots dès le build : la montée des mots démarre en CSS au premier affichage,
 * sans attendre le script (règles [data-intro-split] de global.css). Même rendu que [data-split],
 * que site.ts découpe dans le navigateur. Une ponctuation haute reste collée au mot qui la précède.
 */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function splitTitle(title: string, accent = '', accentClass = 'serif'): string {
  let i = 0
  const words = (text: string) =>
    text
      .split(/(\s+(?![:;!?»]))/)
      .map((part) => (!part || /^\s+$/.test(part) ? part : `<span class="w"><span style="--i:${i++}">${esc(part)}</span></span>`))
      .join('')
  const at = accent ? title.indexOf(accent) : -1
  if (at < 0) return words(title)
  return `${words(title.slice(0, at))}<em class="${accentClass}">${words(accent)}</em>${words(title.slice(at + accent.length))}`
}
