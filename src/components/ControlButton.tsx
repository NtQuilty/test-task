interface ControlButtonProps {
  title: string
  disabled: boolean
  onClick: () => void
}

export const ControlButton: React.FC<ControlButtonProps> = ({ title, disabled, onClick }) => {
  return (
    <button className="btn-primary" disabled={disabled} onClick={onClick} type="button">
      {title}
    </button>
  )
}
