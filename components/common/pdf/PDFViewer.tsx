'use client';

import dynamic from 'next/dynamic';
import type React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { usePDFViewerConfig } from '@/hooks';
import type { PDFDocumentProxy, PDFViewerProps, PDFViewerState } from '@/lib/types';
import { PDFErrorDisplay } from './PDFErrorDisplay';
import { PDFLoadingSpinner } from './PDFLoadingSpinner';
import { PDFToolbar } from './PDFToolbar';

// Import layer CSS so text/annotation overlays render correctly (prevents "duplicate" look)
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

// Align worker with the API version react-pdf is using
export const configurePDFWorker = () => {
  if (typeof window === 'undefined') return;
  pdfjs.GlobalWorkerOptions.workerSrc =
    `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
};

const PDFViewerCore: React.FC<PDFViewerProps> = ({
  fileUrl,
  fileName = 'document.pdf',
  initialPage = 1,
  initialZoom = 1.0,
  height = '600px',
  width = '100%',
  className = '',
  showToolbar = true,
  showDownload = true,
  showNavigation = true,
  showZoom = true,
  showPageCount = true,
  enableTextSelection = true,
  loadingComponent,
  errorComponent,
  onLoadSuccess,
  onLoadError,
  onPageChange,
  onZoomChange,
  renderToolbar,
}) => {
  const config = usePDFViewerConfig();
  const containerRef = useRef<HTMLDivElement>(null);

  const [state, setState] = useState<PDFViewerState>({
    currentPage: initialPage,
    totalPages: 0,
    zoom: initialZoom,
    isLoading: true,
    error: null,
    pdf: null,
  });

  useEffect(() => {
    configurePDFWorker();
  }, []);

  const handleLoadSuccess = useCallback((pdf: any) => {
    const normalized = pdf as unknown as PDFDocumentProxy;
    setState(prev => ({
      ...prev,
      pdf: normalized,
      totalPages: normalized.numPages,
      isLoading: false,
      error: null,
    }));
    onLoadSuccess?.(normalized);
  }, [onLoadSuccess]);

  const handleLoadError = useCallback((error: Error) => {
    setState(prev => ({ ...prev, error, isLoading: false }));
    onLoadError?.(error);
  }, [onLoadError]);

  const handlePageChange = useCallback((page: number) => {
    if (page >= 1 && page <= state.totalPages) {
      setState(prev => ({ ...prev, currentPage: page }));
      onPageChange?.(page);
    }
  }, [state.totalPages, onPageChange]);

  const handleZoomChange = useCallback((zoom: number) => {
    const clamped = Math.max(config.minZoom, Math.min(config.maxZoom, zoom));
    setState(prev => ({ ...prev, zoom: clamped }));
    onZoomChange?.(clamped);
  }, [config.minZoom, config.maxZoom, onZoomChange]);

  const handlePreviousPage = useCallback(
    () => handlePageChange(state.currentPage - 1),
    [state.currentPage, handlePageChange]
  );
  const handleNextPage = useCallback(
    () => handlePageChange(state.currentPage + 1),
    [state.currentPage, handlePageChange]
  );
  const handleZoomIn = useCallback(
    () => handleZoomChange(state.zoom + config.zoomStep),
    [state.zoom, config.zoomStep, handleZoomChange]
  );
  const handleZoomOut = useCallback(
    () => handleZoomChange(state.zoom - config.zoomStep),
    [state.zoom, config.zoomStep, handleZoomChange]
  );

  const handleDownload = useCallback(async () => {
    try {
      const res = await fetch(fileUrl);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
    }
  }, [fileUrl, fileName]);

  const toolbarProps = {
    currentPage: state.currentPage,
    totalPages: state.totalPages,
    zoom: state.zoom,
    onPreviousPage: handlePreviousPage,
    onNextPage: handleNextPage,
    onPageChange: handlePageChange,
    onZoomIn: handleZoomIn,
    onZoomOut: handleZoomOut,
    onZoomChange: handleZoomChange,
    onDownload: handleDownload,
    canGoPrevious: state.currentPage > 1,
    canGoNext: state.currentPage < state.totalPages,
    showDownload,
    showNavigation,
    showZoom,
    showPageCount,
  };

  if (state.error) return errorComponent || <PDFErrorDisplay error={state.error} />;

  // Continuous scroll when navigation is hidden
  const isContinuous = !showNavigation;

  // Show toolbar only if at least one control is enabled
  const shouldShowToolbar = showToolbar && (showDownload || showNavigation || showZoom || showPageCount);

  // Only render pages once the PDF is actually loaded
  const readyToRenderPages = !!state.pdf && state.totalPages > 0;

  return (
    <div
      ref={containerRef}
      className={`pdf-viewer bg-dark border-default border rounded-lg overflow-hidden flex flex-col ${className}`}
      style={{ width, height }}
    >
      {shouldShowToolbar && (
        renderToolbar ? renderToolbar(toolbarProps) : <PDFToolbar {...toolbarProps} />
      )}

      <div className="pdf-content relative flex-1 overflow-auto bg-bg">
        {state.isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            {loadingComponent || <PDFLoadingSpinner />}
          </div>
        )}

        {/* Always mount Document so onLoadSuccess/onLoadError can fire */}
        <Document
          file={fileUrl}
          onLoadSuccess={handleLoadSuccess}
          onLoadError={handleLoadError}
          loading={null} // we handle loading UI ourselves
        >
          <div className="flex flex-col items-center p-4 space-y-4">
            {readyToRenderPages && (
              isContinuous
                ? Array.from({ length: state.totalPages }, (_, i) => (
                    <Page
                      key={`page-${i + 1}`}
                      pageNumber={i + 1}
                      scale={state.zoom}
                      renderAnnotationLayer={true}
                      renderTextLayer={enableTextSelection}
                      className="pdf-page shadow-lg"
                    />
                  ))
                : (
                  <Page
                    key={`page-${state.currentPage}`}
                    pageNumber={state.currentPage}
                    scale={state.zoom}
                    renderAnnotationLayer={true}
                    renderTextLayer={enableTextSelection}
                    className="pdf-page shadow-lg"
                  />
                )
            )}
          </div>
        </Document>
      </div>
    </div>
  );
};

// Client-only export for Next.js
export const PDFViewer = dynamic(() => Promise.resolve(PDFViewerCore), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-96 bg-bg-light border-default border rounded-lg">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent mx-auto mb-2"></div>
        <p className="color-muted text-sm">Loading PDF viewer...</p>
      </div>
    </div>
  ),
});

export default PDFViewer;