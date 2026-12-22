function svgDataUri(label: string, accent: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360" role="img" aria-label="${label}">
  <rect width="640" height="360" fill="#f5f5f5"/>
  <rect x="32" y="32" width="576" height="296" rx="16" fill="#ffffff" stroke="#0a0a0a" stroke-width="4"/>
  <circle cx="160" cy="180" r="56" fill="${accent}"/>
  <rect x="248" y="132" width="280" height="24" rx="6" fill="#0a0a0a"/>
  <rect x="248" y="176" width="220" height="16" rx="6" fill="#404040"/>
  <rect x="248" y="208" width="180" height="16" rx="6" fill="#404040"/>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const THUMBNAILS = {
  safety: svgDataUri(
    'Workplace Safety Basics thumbnail',
    '#1d4ed8',
  ),
  communication: svgDataUri(
    'Inclusive Communication thumbnail',
    '#0a0a0a',
  ),
  data: svgDataUri(
    'Data Handling Essentials thumbnail',
    '#404040',
  ),
} as const
