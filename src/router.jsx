import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const RouterContext = createContext({ path: '/', navigate: () => {} })

function scrollToHash(hash) {
  if (!hash) return
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      const target = document.getElementById(hash)
      if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' })
    })
  })
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => window.location.pathname)

  useEffect(() => {
    const handlePop = () => {
      setPath(window.location.pathname)
      scrollToHash(window.location.hash.replace('#', ''))
    }
    window.addEventListener('popstate', handlePop)
    return () => window.removeEventListener('popstate', handlePop)
  }, [])

  const navigate = useCallback((to) => {
    const [rawPath, hash] = String(to).split('#')
    const nextPath = rawPath || window.location.pathname || '/'
    const samePage = nextPath === window.location.pathname

    if (!samePage) {
      window.history.pushState({}, '', to)
      setPath(nextPath)
      if (hash) {
        scrollToHash(hash)
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
      return
    }

    if (hash) {
      window.history.replaceState({}, '', to)
      scrollToHash(hash)
    }
  }, [])

  return <RouterContext.Provider value={{ path, navigate }}>{children}</RouterContext.Provider>
}

export function useRouter() {
  return useContext(RouterContext)
}

export function Link({ to, children, onClick, ...rest }) {
  const { navigate } = useRouter()

  return (
    <a
      href={to}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        navigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
