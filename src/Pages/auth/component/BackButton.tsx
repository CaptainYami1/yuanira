import { useNavigate } from 'react-router'
import { ArrowLeft } from 'lucide-react'

export function BackButton() {
  const navigate = useNavigate()

  return (
    <button
      type="button"
      onClick={() => navigate(-1)}
      className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-lg px-1.5 py-1 text-sm font-semibold text-primary transition-colors hover:bg-secondary hover:text-[#185849] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
      Back
    </button>
  )
}
