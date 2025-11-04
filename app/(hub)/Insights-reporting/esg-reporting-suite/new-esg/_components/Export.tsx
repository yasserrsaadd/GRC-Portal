import { Button } from '@/components/ui/button'
import { FileText, Lock } from 'lucide-react'

export default function Export() {
  return (
    <div className='space-y-6'>
      <div className='space-y-3'>
        <h3 className='font-semibold text-text'>Report Type</h3>
        <div className='grid grid-cols-2 gap-4'>
          {/* Draft Mode */}
          <div className='p-6 rounded-lg border-2 border-border-main bg-background space-y-4'>
            <div className='flex items-center gap-2'>
              <FileText className='w-5 h-5 text-blue-700' />
              <h4 className='text-lg font-semibold text-text'>Draft Mode</h4>
            </div>
            <p className='text-sm text-muted-foreground'>Editable DOCX for review</p>
            <Button className='w-full bg-blue-700 hover:bg-blue-800 text-white'>
              Export Draft (DOCX)
            </Button>
          </div>

          {/* Final Mode */}
          <div className='p-6 rounded-lg border-2 border-border-main bg-background space-y-4'>
            <div className='flex items-center gap-2'>
              <Lock className='w-5 h-5 text-red-700' />
              <h4 className='text-lg font-semibold text-text'>Final Mode</h4>
            </div>
            <p className='text-sm text-muted-foreground'>Locked PDF for publication</p>
            <Button className='w-full bg-red-700 hover:bg-red-800 text-white'>
              Publish Final (PDF)
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
