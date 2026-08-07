import { useEffect, useRef } from 'react'

type Options = {
  /** Есть ли ещё данные для подгрузки. Если false — observer отключается. */
  hasMore: boolean
  /** Идёт ли сейчас загрузка. Пока true — новые вызовы блокируются. */
  isLoading: boolean
  /** Колбэк, вызывается когда триггер попадает в область видимости. */
  onLoadMore: () => void
  /** Отступ до срабатывания (например "200px" — за 200px до триггера начнётся загрузка). */
  rootMargin?: string
}

/**
 * Хук для бесконечной подгрузки данных через IntersectionObserver.
 * Возвращает ref, который нужно навесить на элемент-триггер в конце списка.
 *
 * @example
 * const triggerRef = useInfiniteScroll({ hasMore, isLoading, onLoadMore: loadNext })
 * return <div ref={triggerRef} />
 */
export function useInfiniteScroll({
  hasMore,
  isLoading,
  onLoadMore,
  rootMargin = '200px',
}: Options) {
  const triggerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const node = triggerRef.current
    if (!node) return
    if (!hasMore) return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry?.isIntersecting && !isLoading && hasMore) {
          onLoadMore()
        }
      },
      { rootMargin },
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
    }
  }, [hasMore, isLoading, onLoadMore, rootMargin])

  return triggerRef
}
