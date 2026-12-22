/**
 * Paramètres de page (filtre, projet de référence, affiche) lus après « # » : les moteurs de recherche ne voient
 * qu’une adresse par page. Les anciens liens « ?ville=… » déjà partagés restent valables.
 */
export function hashParams(): URLSearchParams {
  const params = new URLSearchParams(location.search)
  if (location.hash.includes('=')) new URLSearchParams(location.hash.slice(1)).forEach((v, k) => params.set(k, v))
  return params
}
