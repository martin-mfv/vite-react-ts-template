import { describe, expect, it } from 'vitest'

import { safeRedirect } from '@/shared/lib/safeRedirect'

import { appMeta, getMetaForPath, notFoundMeta } from './seo'

describe('getMetaForPath', () => {
  it('trang công khai được index', () => {
    expect(getMetaForPath('/terms').index).toBe(true)
    expect(getMetaForPath('/terms/').index).toBe(true)
  })

  it('mọi trang /app là noindex', () => {
    expect(getMetaForPath('/app')).toBe(appMeta)
    expect(getMetaForPath('/app/settings')).toBe(appMeta)
  })

  it('đường dẫn lạ dùng meta trang không tìm thấy', () => {
    expect(getMetaForPath('/khong-co')).toBe(notFoundMeta)
  })
})

describe('safeRedirect', () => {
  it('giữ đường dẫn nội bộ', () => {
    expect(safeRedirect('/app/settings?tab=1')).toBe('/app/settings?tab=1')
  })

  it('chặn chuyển hướng ra ngoài', () => {
    expect(safeRedirect('//evil.com')).toBe('/app')
    expect(safeRedirect('https://evil.com')).toBe('/app')
    expect(safeRedirect(undefined)).toBe('/app')
  })
})
