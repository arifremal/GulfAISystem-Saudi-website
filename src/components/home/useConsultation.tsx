import { useState, type ReactNode } from 'react'
import { LazyConsultationModal } from './LazyConsultationModal'

/**
 * Lets any homepage section open the shared consultation modal.
 * Render `modal` once in the section that owns the trigger.
 */
export function useConsultation(): { open: () => void; modal: ReactNode } {
  const [isOpen, setIsOpen] = useState(false)

  return {
    open: () => setIsOpen(true),
    modal: isOpen ? <LazyConsultationModal onClose={() => setIsOpen(false)} /> : null,
  }
}
