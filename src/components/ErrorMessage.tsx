interface ErrorMessageProps {
  message: string
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="bg-red-100 border border-red-200 rounded-md text-red-900 text-sm mb-6 p-3">
      <strong>Error:</strong> {message}
    </div>
  )
}
