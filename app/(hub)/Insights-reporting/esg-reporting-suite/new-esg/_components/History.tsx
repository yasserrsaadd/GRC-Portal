import { Download, FileText } from 'lucide-react'

export default function History() {
  const reports = [
    {
      id: 1,
      title: 'Q3 2024 Multi-Framework Report (GRI + GCC + ISSB)',
      date: '2024-09-30',
      format: 'PDF',
      size: '3.2 MB',
      downloads: 234,
      frameworks: ['GRI', 'GCC', 'ISSB S2']
    },
    {
      id: 2,
      title: 'H1 2024 GRI Standards Report',
      date: '2024-06-30',
      format: 'PDF',
      size: '2.8 MB',
      downloads: 189,
      frameworks: ['GRI']
    },
    {
      id: 3,
      title: 'Q2 2024 GCC ESG Disclosure',
      date: '2024-06-15',
      format: 'PDF',
      size: '1.5 MB',
      downloads: 156,
      frameworks: ['GCC']
    },
    {
      id: 4,
      title: 'Annual Integrated Report 2023 (GRI + ISSB + CSRD)',
      date: '2024-03-15',
      format: 'PDF',
      size: '1.5 MB',
      downloads: 156,
      frameworks: ['GRI', 'ISSB S1', 'ISSB S2', 'CSRD']
    }
  ]

  return (
    <div className='space-y-4'>
      {reports.map((report) => (
        <div
          key={report.id}
          className='p-6 rounded-lg border border-border-main bg-background'
        >
          <div className='flex items-start justify-between'>
            <div className='flex gap-4 flex-1'>
              <div className='w-10 h-10 rounded-lg bg-accent flex items-center justify-center flex-shrink-0'>
                <FileText className='w-5 h-5 text-primary' />
              </div>

              <div className='flex-1 space-y-2'>
                <h4 className='font-semibold text-text'>{report.title}</h4>

                <div className='flex items-center gap-3 text-sm text-muted-foreground'>
                  <span>• {report.date}</span>
                  <span>• {report.format}</span>
                  <span>• {report.size}</span>
                  <span>• {report.downloads} downloads</span>
                </div>

                <div className='flex gap-2'>
                  {report.frameworks.map((framework) => (
                    <span
                      key={framework}
                      className='px-3 py-1 rounded-md bg-purple-100 text-purple-700 text-xs font-medium'
                    >
                      {framework}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button className='p-2 hover:bg-accent rounded-lg transition-colors'>
              <Download className='w-5 h-5 text-muted-foreground hover:text-text' />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
