import { ref, watch } from 'vue'

// Idioma do site. A escolha fica no localStorage com a chave "lang", que é a mesma
// usada pelos deep dives (mesmo domínio): escolher inglês aqui vale lá também.
function initial() {
  const q = new URLSearchParams(location.search).get('lang')
  if (q === 'pt' || q === 'en') return q
  const saved = localStorage.getItem('lang')
  if (saved === 'pt' || saved === 'en') return saved
  return (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

export const lang = ref(initial())

watch(
  lang,
  (v) => {
    localStorage.setItem('lang', v)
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

export function toggleLang() {
  lang.value = lang.value === 'pt' ? 'en' : 'pt'
}
