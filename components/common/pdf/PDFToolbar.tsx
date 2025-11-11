import type { ChangeEvent, FC, KeyboardEvent } from 'react';
import { LuChevronLeft, LuChevronRight, LuCircleMinus, LuCirclePlus } from 'react-icons/lu';
import { TbFileDownload } from 'react-icons/tb';
import { Button } from '@/components/common';

export interface ToolbarProps {
  currentPage: number;
  totalPages: number;
  zoom: number;
  onPreviousPage: () => void;
  onNextPage: () => void;
  onPageChange: (page: number) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onZoomChange: (zoom: number) => void;
  onDownload: () => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
  showDownload?: boolean;
  showNavigation?: boolean;
  showZoom?: boolean;
  showPageCount?: boolean;
}

export const PDFToolbar: FC<ToolbarProps> = ({
  currentPage,
  totalPages,
  zoom,
  onPreviousPage,
  onNextPage,
  onPageChange,
  onZoomIn,
  onZoomOut,
  onDownload,
  canGoPrevious,
  canGoNext,
  showDownload = true,
  showNavigation = true,
  showZoom = true,
  showPageCount = true,
}) => {
  const renderNav = showNavigation && totalPages > 0;
  const renderZoom = showZoom;
  const renderDownload = showDownload;
  const renderPageCount = showPageCount && totalPages > 0;

  const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const page = parseInt(e.target.value, 10);
    if (!Number.isNaN(page) && page >= 1 && page <= totalPages) onPageChange(page);
  };
  const onInputEnter = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const page = parseInt((e.target as HTMLInputElement).value, 10);
      if (!Number.isNaN(page) && page >= 1 && page <= totalPages) onPageChange(page);
    }
  };

  const nothingToShow = !renderNav && !renderZoom && !renderDownload && !renderPageCount;
  if (nothingToShow) return null;

  return (
    <div className="pdf-toolbar bg-inset border-b border-default px-4 py-2 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        {renderNav ? (
          <>
            <Button onClick={onPreviousPage} disabled={!canGoPrevious} title="Previous page" size="sm">
              <LuChevronLeft />
            </Button>
            <div className="flex items-center space-x-2">
              <input
                type="number"
                value={currentPage}
                onChange={onInputChange}
                onKeyDown={onInputEnter}
                min={1}
                max={totalPages}
                className="w-12 px-2 py-1 text-sm border border-default rounded bg-elevated color-primary text-center focus:outline-none ring-focus"
                aria-label="Current page"
              />
              {renderPageCount && <span className="text-sm color-muted">of {totalPages}</span>}
            </div>
            <Button onClick={onNextPage} disabled={!canGoNext} title="Next page" size="sm">
              <LuChevronRight />
            </Button>
          </>
        ) : (
          renderPageCount && <span className="text-sm color-muted">{totalPages} pages</span>
        )}
      </div>

      <div className="flex items-center space-x-2">
        {renderZoom && (
          <>
            <Button onClick={onZoomOut} title="Zoom out" size="sm" variant='outlined'>
              <LuCircleMinus size={18} />
            </Button>
            <span className="text-sm color-muted select-none min-w-16 text-center">{Math.round(zoom * 100)}%</span>
            <Button onClick={onZoomIn} title="Zoom in" size="sm" variant='outlined'>
              <LuCirclePlus size={18} />
            </Button>
          </>
        )}
      </div>

      <div className="flex items-center space-x-2">
        {renderDownload && (
          <Button onClick={onDownload} title="Download PDF" variant="primary" size="sm" className="justify-center items-center inline-flex">
            <TbFileDownload size={18} />
            <span className="ml-1">Download</span>
          </Button>
        )}
      </div>
    </div>
  );
};

export default PDFToolbar;