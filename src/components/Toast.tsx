import { Check, X } from 'lucide-react'

type ToastProps = {
  message: string
  onClose: () => void
}

export function Toast({ message, onClose }: ToastProps) {
  return (
    <div className="toast" role="status">
      <Check size={16} />
      {message}
      <button aria-label="Dismiss" onClick={onClose}>
        <X size={15} />
      </button>
    </div>
  )
}
