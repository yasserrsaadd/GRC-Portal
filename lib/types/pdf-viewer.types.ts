import type { ReactNode } from "react";

export interface PDFViewerProps {
    fileUrl: string;
    fileName?: string;
    initialPage?: number;
    initialZoom?: number;
    height?: string | number;
    width?: string | number;
    className?: string;
    showToolbar?: boolean;
    showDownload?: boolean;
    showNavigation?: boolean;
    showZoom?: boolean;
    showPageCount?: boolean;
    enableTextSelection?: boolean;
    loadingComponent?: ReactNode;
    errorComponent?: ReactNode;
    onLoadSuccess?: (pdf: PDFDocumentProxy) => void;
    onLoadError?: (error: Error) => void;
    onPageChange?: (page: number) => void;
    onZoomChange?: (zoom: number) => void;
    renderToolbar?: (props: ToolbarProps) => ReactNode;
}

export interface PDFDocumentProxy {
    numPages: number;
    fingerprint: string;
    [key: string]: any;
}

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
}

export interface PDFViewerState {
    currentPage: number;
    totalPages: number;
    zoom: number;
    isLoading: boolean;
    error: Error | null;
    pdf: PDFDocumentProxy | null;
}

export type ZoomLevel = 'fit-width' | 'fit-page' | 'actual-size' | number;

export interface PDFViewerConfig {
    minZoom: number;
    maxZoom: number;
    zoomStep: number;
    defaultZoom: number;
    workerSrc: string;
}