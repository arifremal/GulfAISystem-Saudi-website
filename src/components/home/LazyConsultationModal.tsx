import { lazy, Suspense } from 'react'

const ConsultationModal = lazy(() =>
  import('../ConsultationModal').then((m) => ({ default: m.ConsultationModal })),
)

export function LazyConsultationModal({ onClose }: { onClose: () => void }) {
  return (
    <Suspense fallback={null}>
      <ConsultationModal open onClose={onClose} />
    </Suspense>
  )
}
