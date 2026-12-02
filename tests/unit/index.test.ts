// @vitest-environment node
import { createMemoryRouter, createStaticHandler } from 'react-router'
import { describe, expect, it } from 'vitest'
import { loader } from '../../app/routes/index'

describe('index redirect', () => {
  it('redirects server requests before rendering', async () => {
    const handler = createStaticHandler([{ path: '/', loader }])
    const response = await handler.query(new Request('http://localhost/'))

    expect(response).toBeInstanceOf(Response)
    if (!(response instanceof Response)) throw new Error('Expected a redirect')
    expect(response.status).toBe(302)
    expect(response.headers.get('Location')).toBe('/dashboard-user/manufacture')
  })

  it('replaces the current history entry during client navigation', async () => {
    const router = createMemoryRouter(
      [
        { path: '/previous' },
        { path: '/', loader },
        { path: '/dashboard-user/manufacture' },
      ],
      { initialEntries: ['/previous'] },
    )

    await router.navigate('/')
    expect(router.state.location.pathname).toBe('/dashboard-user/manufacture')
    expect(router.state.historyAction).toBe('REPLACE')
    router.dispose()
  })
})
