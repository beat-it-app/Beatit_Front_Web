// Vercel 서버에서 실행되는 함수. 브라우저의 /api/* 요청을 백엔드로 대신 전달한다.
// 백엔드 주소는 Vercel 환경변수 API_ORIGIN에만 두어, 코드와 브라우저 어디에도 드러나지 않게 한다.

const ALLOWED_PREFIX = 'performances'

const fail = (status: number, message: string) =>
  Response.json({ success: false, status, message, data: null }, { status })

export default {
  async fetch(request: Request): Promise<Response> {
    const origin = process.env.API_ORIGIN
    if (!origin) return fail(500, '서버 주소가 설정되지 않았어요.')
    if (request.method !== 'GET') return fail(405, '조회만 할 수 있어요.')

    // vercel.json이 /api/performances/1 을 /api/proxy?__path=performances/1 로 바꿔서 넘겨준다
    const url = new URL(request.url)
    const path = url.searchParams.get('__path') ?? ''
    if (!path.startsWith(ALLOWED_PREFIX)) return fail(404, '지원하지 않는 요청이에요.')
    url.searchParams.delete('__path')

    const query = url.searchParams.toString()
    const target = `${origin}/${path}${query ? `?${query}` : ''}`

    try {
      const response = await fetch(target, { headers: { Accept: 'application/json' } })
      return new Response(response.body, {
        status: response.status,
        headers: { 'Content-Type': response.headers.get('Content-Type') ?? 'application/json' },
      })
    } catch {
      return fail(502, '서버에 연결하지 못했어요.')
    }
  },
}
