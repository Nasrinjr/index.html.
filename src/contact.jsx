import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const ContactContext = createContext(null)

export function ContactProvider({ children }) {
  const [dialog, setDialog] = useState({ open: false, service: '' })

  const openContact = useCallback((service = '') => {
    setDialog({ open: true, service })
  }, [])

  const closeContact = useCallback(() => {
    setDialog((current) => ({ ...current, open: false }))
  }, [])

  const value = useMemo(
    () => ({ dialog, openContact, closeContact }),
    [dialog, openContact, closeContact],
  )

  return <ContactContext.Provider value={value}>{children}</ContactContext.Provider>
}

export function useContact() {
  return useContext(ContactContext)
}
