import { useEffect } from 'react'

import type { PageMeta } from '@/app/seo'

function setMetaTag(name: string, content: string | undefined) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)
  if (content === undefined) {
    tag?.remove()
    return
  }
  if (!tag) {
    tag = document.createElement('meta')
    tag.name = name
    document.head.append(tag)
  }
  tag.content = content
}

/** Cập nhật <title>, description và robots khi chuyển trang phía trình duyệt. */
export function useDocumentMeta(meta: PageMeta) {
  useEffect(() => {
    document.title = meta.title
    setMetaTag('description', meta.description)
    setMetaTag('robots', meta.index ? undefined : 'noindex')
  }, [meta])
}
