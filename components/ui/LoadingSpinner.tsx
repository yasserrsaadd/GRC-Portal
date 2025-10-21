import { PiSpinner } from 'react-icons/pi'

const LoadingSpinner = () => {
  return (
    <div className='border-border-strong border-2 flex justify-center items-center rounded-sm w-6 h-6'>
        <PiSpinner size={20} className='animate-spin text-primary' />
    </div>
  )
}

export default LoadingSpinner