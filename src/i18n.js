import { ref, watch } from 'vue'

// Idioma do site: inglês por padrão. ?lang=pt abre em português; a escolha no botão vale
// para a aba (sessionStorage, para voltar de um deep dive no mesmo idioma) e vai na URL.
// Os links para os deep dives levam o idioma atual (?lang=pt); sem ele, eles abrem em inglês.
function initial() {
  const q = new URLSearchParams(location.search).get('lang')
  if (q === 'pt' || q === 'en') return q
  try {
    const s = sessionStorage.getItem('lang')
    if (s === 'pt' || s === 'en') return s
  } catch (e) {}
  return 'en'
}

// ?lang=pt quando o site está em português; em inglês (o padrão) a URL fica limpa
function urlComIdioma(url, v) {
  const u = new URL(url, location.href)
  if (v === 'pt') u.searchParams.set('lang', 'pt')
  else u.searchParams.delete('lang')
  return u.toString()
}

export const lang = ref(initial())

watch(
  lang,
  (v) => {
    try { sessionStorage.setItem('lang', v) } catch (e) {}
    history.replaceState(history.state, '', urlComIdioma(location.href, v))
    document.documentElement.lang = v === 'pt' ? 'pt-BR' : 'en'
    document.title = v === 'pt' ? 'Danilo Honda · Analista de Dados' : 'Danilo Honda · Data Analyst'
  },
  { immediate: true }
)

// tr({ pt, en }) devolve o texto no idioma atual; qualquer outro valor passa direto.
export function tr(v) {
  if (Array.isArray(v)) return v.map(tr)
  if (v && typeof v === 'object' && 'pt' in v && 'en' in v) return v[lang.value]
  return v
}

// links para os outros sites do portfólio (deep dives e demos) no idioma atual
export function comIdioma(url) {
  if (!/^https:\/\/danilohonda\.github\.io\//.test(url || '')) return url
  return urlComIdioma(url, lang.value)
}

export function toggleLang() {
  lang.value = lang.value === 'pt' ? 'en' : 'pt'
}
