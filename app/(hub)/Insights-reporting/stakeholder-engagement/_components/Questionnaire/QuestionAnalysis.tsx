'use client';

import { Button } from '@/components/common';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { type ChartConfig, ChartContainer, ChartTooltip } from '@/components/ui/chart';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { Question } from '@/lib/types/questionnaire.types';
import Cookies from 'js-cookie';
import { useState } from 'react';
import { BsStars } from 'react-icons/bs';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from 'recharts';

const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

interface Analytics {
  questionWiseAnalysis: Question[];
}

interface QuestionAnalysisProps {
  analytics: Analytics;
}

function QuestionAnalysis({ analytics }: QuestionAnalysisProps) {
  const { questionWiseAnalysis } = analytics || { questionWiseAnalysis: [] };

  const [aiSummary, setAiSummary] = useState('');
  const [open, setOpen] = useState(false);
  const [currentQuestionText, setCurrentQuestionText] = useState('');

  if (!questionWiseAnalysis || questionWiseAnalysis.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No question analysis available.</p>
      </div>
    );
  }

  const getAISummary = async (question: string, answers: string[]) => {
    try {
      if (!answers || !Array.isArray(answers)) {
        throw new Error('Answers must be provided as an array');
      }

      const token = Cookies.get('accessToken');

      if (!token) {
        console.error('Access token not found in cookies');
        setAiSummary('Authentication token is missing. Please log in again.');
        return null;
      }

      // Prepare the request body
      const requestBody = {
        processor: 'survey',
        resources: {
          question: question,
          answers: answers,
          output_type: 'shorten',
        },
      };

      const response = await fetch('https://gen-ai0-staging.azurewebsites.net/process_request', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data?.ai_response?.overview) {
        throw new Error('Invalid response structure from AI service');
      }

      const summary = data.ai_response.overview;
      setAiSummary(summary);
      console.log('AI Summary:', summary);
      return summary;
    } catch (error) {
      console.error('Error getting AI summary:', error);

      setAiSummary('Unable to generate summary at this time. Please try again later.');
      return null;
    }
  };

  // generating summary and opening dialog
  const handleGenerateSummary = async (questionText: string, textResponses: string[]) => {
    setCurrentQuestionText(questionText);
    await getAISummary(questionText, textResponses);
    setOpen(true);
  };

  const renderQuestionCard = (question: Question, index: number) => {
    const chartConfig: ChartConfig = {
      responses: { label: 'Responses', color: 'var(--primary)' },
    };

    const CustomTooltipContent = ({ active, payload, label }: any) => {
      if (active && payload && payload.length) {
        return (
          <div className="border border-border rounded-md p-2 bg-background shadow-sm">
            <p className="text-sm font-medium text-foreground">{label}</p>
            <p className="text-sm text-accent">{payload[0].value} responses</p>
          </div>
        );
      }
      return null;
    };

    const renderTextResponses = () => {
      if (!question.textResponses || question.textResponses.length === 0) {
        return <p className="text-muted-foreground italic">No responses available.</p>;
      }

      return (
        <ul className="space-y-2">
          {question.textResponses.map((response, idx) => (
            <li key={idx} className="flex items-center space-x-3">
              <Avatar className="h-6 w-6 flex-shrink-0 bg-info-muted/20">
                <AvatarFallback className="h-6 w-6 text-sm text-info">{idx + 1}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm">{response || 'No response provided'}</p>
              </div>
            </li>
          ))}
        </ul>
      );
    };

    const renderBarChart = () => {
      if (!question.options || question.options.length === 0) {
        return <p className="text-muted-foreground">No options data available.</p>;
      }

      // Prepare data for chart
      const chartData = question.options.map((opt) => ({
        option: opt.option,
        responses: opt.count,
      }));

      return (
        <Card className="mt-4 p-0 border-none shadow-none bg-background">
          <CardHeader>
            <CardTitle>Bar Chart View</CardTitle>
          </CardHeader>
          <CardContent className="px-0">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-muted)" />
                  <XAxis
                    dataKey="option"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    fontSize={10}
                    angle={-8}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis />
                  {/* <ChartTooltip content={<CustomTooltipContent />}/> */}
                  <Bar dataKey="responses" fill=" #359A9B" radius={4} className="hover:bg-transparent"/>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      );
    };

    return (
      <Card
        key={question.questionId}
        className="mb-6 bg-background shadow-sm rounded-md border-border p-4 dark:bg-bg-2"
      >
        <CardHeader className="p-0">
          <div className="flex items-center gap-4">
            <Avatar className="h-8 w-8 flex-shrink-0 bg-info-muted/20">
              <AvatarFallback className="h-8 w-8 text-lg text-info">{index + 1}</AvatarFallback>
            </Avatar>
            <CardTitle className="text-lg">{question.questionText}</CardTitle>
          </div>
        </CardHeader>
        <hr className="border-border" />
        <CardContent className="pt-6">
          {question.type === 'text' ? (
            <>
              {/* Generate AI Summary */}
              <div className="flex justify-end mb-4">
                <Button
                  variant="PRIMARY"
                  size="sm"
                  className="flex items-center gap-2 bg-primary-muted/30 text-primary hover:bg-primary-muted/30/90"
                  onClick={() =>
                    handleGenerateSummary(question.questionText, question.textResponses || [])
                  }
                >
                  <BsStars />
                  <span>Generate AI Summary</span>
                </Button>
              </div>
              <h4 className="text-sm font-semibold mb-3">
                Text Responses ({question.responseCount})
              </h4>
              <div className="max-h-64 overflow-y-auto">{renderTextResponses()}</div>
            </>
          ) : (
            renderBarChart()
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md bg-background">
          <DialogHeader>
            <DialogTitle>AI Summary for: {currentQuestionText}</DialogTitle>
          </DialogHeader>
          <div className="bg-primary-muted/30 rounded-md p-4">
            <p className="text-sm dark:text-black">{aiSummary}</p>
          </div>
        </DialogContent>
      </Dialog>

      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold mb-2">Question Analysis</h3>
        </div>
        <p className="text-muted mb-8">Detailed breakdown of responses by question</p>
        <div>
          {questionWiseAnalysis.map((question: Question, index: number) =>
            renderQuestionCard(question, index),
          )}
        </div>
      </div>
    </>
  );
}

export default QuestionAnalysis;
