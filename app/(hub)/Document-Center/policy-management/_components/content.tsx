'use client';

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Spinner } from "@/components/ui/spinner";
import ReactMarkdown from "react-markdown";
import Requests from '@/lib/api';
import { TasksProgressProps } from "@/lib/types";


export default function Content({ policyDetails, loading }: TasksProgressProps) {
  const [data, setData] = useState<any>(null);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [markdownContent, setMarkdownContent] = useState("");

  useEffect(() => {
    const fetchReleaseData = async () => {
      if (!policyDetails?.last_release?.id) {
        setError("No release data available");
        return;
      }

      const releaseId = policyDetails.last_release.id;

      try {
        setFetchLoading(true);
        setError(null);
        const releaseData = await Requests.PolicyManagement.getRelease(releaseId);
        setData(releaseData);

        if (releaseData?.markdown) {
          setMarkdownContent(releaseData.markdown);
        }
      } catch (err) {
        console.error("Error fetching release data:", err);
        setError("Failed to fetch release data");
      } finally {
        setFetchLoading(false);
      }
    };

    if (policyDetails?.last_release?.id) {
      fetchReleaseData();
    } else {
      setData(null);
      setError(null);
    }
  }, [policyDetails?.last_release?.id]);

  const handleViewFullDocument = () => {
    if (!markdownContent) {
      setMarkdownContent(`### 1. No Release Data Available`);
    }
    setIsOpen(true);
  };

  if (loading || fetchLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner className="size-8" />
      </div>
    );
  }

  if (!policyDetails) {
    return (
      <div className="max-w-7xl mx-auto p-4 bg-background rounded-xl border border-border-main">
        <div className="text-center py-8">
          <p className="text-muted-foreground">No policy selected</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto p-4 bg-background rounded-xl border border-border-main">
        <div className="text-center py-8">
          <p className="text-destructive">{error}</p>
          <Button onClick={() => window.location.reload()} className="mt-4" variant="outline">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 bg-background rounded-xl border border-border-main">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-xl font-bold text-foreground">Policy Sections</h2>
        <Button onClick={handleViewFullDocument} className="bg-success-active hover:bg-success-hover">
          View Full Document
        </Button>
      </div>

      {/* Sections */}
      <div className="space-y-4">
        {!data ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">Loading sections...</p>
          </div>
        ) : !data.sections || data.sections.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No sections available for this policy</p>
          </div>
        ) : (
          data.sections.map((section: any, index: number) => (
            <div
              key={section.id || index}
              className="border border-border-main rounded-lg py-4 px-4"
            >
              <h3 className="font-bold text-lg text-foreground mb-2">
                {section.title || `Section ${index + 1}`}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {section.content || "No content available"}
              </p>
              {section.changed_at && (
                <p className="text-xs text-muted-foreground mt-2">
                  Last Update:{" "}
                  {new Date(section.changed_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "numeric",
                    day: "numeric",
                  })}
                </p>
              )}
            </div>
          ))
        )}
      </div>

      {/* DocVault Info */}
      <div className="mt-4">
        <h2 className="text-lg font-bold text-foreground mb-4">DocVault Integration</h2>
        <p className="text-sm text-foreground bg-active-tabs p-6 rounded-lg">
          This policy is stored in DocVault with automatic version control, approval workflows, and audit trails. All changes are tracked and previous versions are archived.
        </p>
      </div>

      {/* Full Document Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">Full Policy Document</DialogTitle>
          </DialogHeader>

          <ScrollArea className="max-h-[75vh] mt-2">
            <div
              className="prose prose-sm max-w-none dark:prose-invert text-foreground leading-relaxed p-2"
              style={{
                fontFamily:
                  'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif',
              }}
            >
              <ReactMarkdown
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-2xl font-bold mb-4 border-b border-border-main pb-2">
                      {children}
                    </h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-xl font-bold mb-3 mt-6">{children}</h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-lg font-semibold mb-2 mt-4">{children}</h3>
                  ),
                  p: ({ children }) => (
                    <p className="mb-4 leading-relaxed text-sm">{children}</p>
                  ),
                  ul: ({ children }) => (
                    <ul className="mb-4 pl-6 list-disc space-y-1">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="mb-4 pl-6 list-decimal space-y-1">{children}</ol>
                  ),
                  li: ({ children }) => (
                    <li className="text-sm leading-relaxed">{children}</li>
                  ),
                  strong: ({ children }) => (
                    <strong className="font-semibold">{children}</strong>
                  ),
                  em: ({ children }) => <em className="italic">{children}</em>,
                  code: ({ children }) => (
                    <code className="bg-muted px-2 py-1 rounded text-sm font-mono">
                      {children}
                    </code>
                  ),
                  pre: ({ children }) => (
                    <pre className="bg-muted p-4 rounded-lg mb-4 overflow-x-auto">
                      {children}
                    </pre>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-primary pl-4 italic mb-4">
                      {children}
                    </blockquote>
                  ),
                  a: ({ children, href }) => (
                    <a
                      href={href}
                      className="text-primary underline hover:text-primary/80"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {children}
                    </a>
                  ),
                }}
              >
                {markdownContent || "No content available"}
              </ReactMarkdown>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}
