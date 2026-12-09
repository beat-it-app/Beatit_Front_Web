const icons = import.meta.glob<string>('/src/assets/icons/**/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})

/** assets/icons 아래 경로에서 .svg를 뺀 이름으로 파일 주소를 찾는다. 예: 'performance/play' */
export function iconUrl(name: string): string | undefined {
  return icons[`/src/assets/icons/${name}.svg`]
}
