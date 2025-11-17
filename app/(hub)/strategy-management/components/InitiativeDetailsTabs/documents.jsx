import { GrView } from 'react-icons/gr';
import { AiOutlineDownload } from 'react-icons/ai';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FileIcon } from 'lucide-react';

export default function documents() {
  // Document data
  const documents = [
    {
      id: 1,
      name: 'Project Charter',
      size: '1.8 MB',
      type: 'DOCX',
      date: '2025-07-06'
    },
    {
      id: 2,
      name: 'Technical Specification',
      size: '1.8 MB',
      type: 'DOCX',
      date: '2025-07-08'
    },
    {
      id: 3,
      name: 'Risk Register',
      size: '1.8 MB',
      type: 'XLSX',
      date: '2025-07-08'
    }
  ];

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Project Documents</h2>
        <Button disabled>
          Upload Document
        </Button>
      </div>

      {/* Document List */}
      <div className="space-y-2 mb-8">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="p-4 flex justify-between items-center bg-active-overlay/80 rounded-md"
          >
            <div className="flex items-center space-x-3">
              {/* File Icon */}
              <div className="w-10 h-10 flex items-center justify-center bg-secondary rounded-full text-muted-foreground">
                <FileIcon size={20} />
              </div>

              {/* Document Info */}
              <div>
                <p className="font-medium">{doc.name}</p>
                <div className="flex items-center text-sm text-muted-foreground space-x-2">
                  <span>{doc.size}</span>
                  <span>•</span>
                  <span>{doc.type}</span>
                  <span>•</span>
                  <span>{doc.date}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Button disabled variant='ghost' size='icon'>
                <GrView size={20} />
              </Button>
              <Button disabled variant='ghost' size='icon'>
                <AiOutlineDownload size={20} />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* DocVault Integration Section */}
      <div>
        <h2 className="text-xl font-bold mb-4">DocVault Integration</h2>
        <div className="bg-active-overlay/80 rounded-md p-4">
          <p className="text-muted-foreground">
            All documents are stored in your existing DocVault system with automatic version control and audit trails.
          </p>
        </div>
      </div>
    </div>
  );
}
