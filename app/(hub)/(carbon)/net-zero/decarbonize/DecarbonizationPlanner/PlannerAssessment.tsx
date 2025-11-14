"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Requests from "@/lib/api/index";
import { Spinner } from "@/components/ui/spinner";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ReadinessBreakdown {
  [key: string]: number | { [key: string]: number } | undefined;
  additional_readiness?: {
    [key: string]: number;
  };
}

interface AssessmentResult {
  score?: number;
  stage_description?: string;
  readiness_breakdown?: ReadinessBreakdown;
}

interface ChartDataPoint {
  year: string;
  actual: number | null;
  target: number | null;
}

interface PlannerAssessmentProps {
  aiLoading: boolean;
  activeStep: number;
  setActiveStep: (step: number) => void;
  setFinishedSteps: React.Dispatch<React.SetStateAction<number[]>>;
  generateStrategies: () => Promise<void>;
}

const PlannerAssessment: React.FC<PlannerAssessmentProps> = ({
  aiLoading,
  activeStep,
  setActiveStep,
  setFinishedSteps,
  generateStrategies,
}) => {
  const { t } = useTranslation();
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const [baselineYear, setBaselineYear] = useState<string>("2019");
  const [targetYear, setTargetYear] = useState<string>("2030");
  const [pathwayShape, setPathwayShape] = useState<string>("linear");
  const [targetType, setTargetType] = useState<string>("reduction");
  const [targetPercent, setTargetPercent] = useState<string>("50");

  const getData = async (): Promise<void> => {
    setLoading(true);
    try {
      const res = await Requests.S2.getAssessment();
      setResult(res.data.ai_response);
    } catch (er) {
      console.log("Error:", er);
    }
    setLoading(false);
  };

  useEffect(() => {
    getData();
  }, []);

  const generateChartData = (): ChartDataPoint[] => {
    const baseline = parseInt(baselineYear);
    const target = parseInt(targetYear);
    const years = target - baseline + 1;
    const data: ChartDataPoint[] = [];

    const actualDataPoints = [
      { year: 2019, value: 0 },
      { year: 2020, value: 12 },
      { year: 2021, value: 28 },
      { year: 2022, value: 32 },
      { year: 2023, value: 50 },
      { year: 2024, value: 52 },
      { year: 2025, value: 58 },
      { year: 2028, value: 62 },
      { year: 2029, value: 65 }
    ];

    for (let i = 0; i < years; i++) {
      const year = baseline + i;
      const progress = i / (years - 1);

      let targetValue: number;
      if (pathwayShape === "linear") {
        targetValue = progress * parseInt(targetPercent);
      } else if (pathwayShape === "exponential") {
        targetValue = Math.pow(progress, 1.5) * parseInt(targetPercent);
      } else {
        targetValue = Math.pow(progress, 0.7) * parseInt(targetPercent);
      }

      const actualPoint = actualDataPoints.find(p => p.year === year);

      data.push({
        year: year.toString(),
        actual: actualPoint ? actualPoint.value : null,
        target: Math.round(targetValue * 10) / 10
      });
    }

    return data;
  };

  const chartData = generateChartData();

  const calculateMetrics = () => {
    const currentYear = new Date().getFullYear();
    const yearsElapsed = currentYear - parseInt(baselineYear);
    const totalYears = parseInt(targetYear) - parseInt(baselineYear);
    const currentActual = chartData.find(d => d.year === currentYear.toString())?.actual || 52;
    const targetAtYear = chartData.find(d => d.year === currentYear.toString())?.target || 45;

    return {
      reductionVsBaseline: Math.round(currentActual),
      targetAlignment: Math.round((currentActual / targetAtYear) * 100),
      implementationProgress: Math.round((yearsElapsed / totalYears) * 100)
    };
  };

  const metrics = calculateMetrics();

  const RingProgressComponent = ({ value }: { value: number }) => {
    const circumference = 2 * Math.PI * 80;
    const offset = circumference - (value / 100) * circumference;

    return (
      <div className="relative w-[200px] h-[200px] flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="100"
            cy="100"
            r="80"
            stroke="var(--bg-4)"
            strokeWidth="15"
            fill="none"
          />
          <circle
            cx="100"
            cy="100"
            r="80"
            stroke="var(--primary-main)"
            strokeWidth="15"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-bold text-text">
            {value}%
          </span>
          <span className="text-text-muted text-sm font-en-body mt-1">
            Overall Maturity
          </span>
        </div>
      </div>
    );
  };

  return (
    <>
      {activeStep === 1 && (
        <div className="relative space-y-6">
          {loading && (
            <div className="flex bg-bg-2 justify-center items-center p-2 absolute inset-0 w-full h-full z-10">
              <Spinner />
            </div>
          )}

          <div>
            <h2 className="text-2xl mt-3 font-bold text-primary font-en-body">
              {t("AI-Generated Decarbonisation Readiness")}
            </h2>
            <p className="text-sm text-text-subtle mb-1 font-en-body">
              {t("Scores derived using SustainGRC's AI trained on submitted data.")}
            </p>
          </div>

          <div className="grid grid-cols-5 gap-4">
            <div className="space-y-2">
              <Label htmlFor="baseline-year" className="font-en-body">{t("Baseline Year")}</Label>
              <Select value={baselineYear} onValueChange={setBaselineYear}>
                <SelectTrigger className="w-full" id="baseline-year">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border border-border-subtle">
                  {Array.from({ length: 20 }, (_, i) => 2010 + i).map(year => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="target-year" className="font-en-body">{t("Target Year")}</Label>
              <Select value={targetYear} onValueChange={setTargetYear}>
                <SelectTrigger className="w-full" id="target-year">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border border-border-subtle">
                  {Array.from({ length: 30 }, (_, i) => 2025 + i).map(year => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="pathway-shape" className="font-en-body">{t("Pathway Shape")}</Label>
              <Select value={pathwayShape} onValueChange={setPathwayShape}>
                <SelectTrigger className="w-full" id="pathway-shape">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border border-border-subtle">
                  <SelectItem value="linear">{t("Linear")}</SelectItem>
                  <SelectItem value="exponential">{t("Exponential")}</SelectItem>
                  <SelectItem value="frontloaded">{t("Front-loaded")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="target-type" className="font-en-body">{t("Target Type")}</Label>
              <Select value={targetType} onValueChange={setTargetType}>
                <SelectTrigger className="w-full" id="target-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border border-border-subtle">
                  <SelectItem value="reduction">{t("% Reduction")}</SelectItem>
                  <SelectItem value="absolute">{t("Absolute Target")}</SelectItem>
                  <SelectItem value="intensity">{t("Intensity Target")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="target-percent" className="font-en-body">{t("Target %")}</Label>
              <Input
                id="target-percent"
                type="number"
                value={targetPercent}
                onChange={(e) => setTargetPercent(e.target.value)}
                min="0"
                max="100"
              />
            </div>
          </div>

          <Card className="border-border-subtle">
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 gap-8">
                <div className="flex flex-col items-center justify-center">
                  <RingProgressComponent value={result?.score || 54} />
                  <p className="text-text-muted text-xl">Overall Maturity</p>
                  <p className="text-center text-text-muted font-en-body text-sm">
                    {result?.stage_description}
                  </p>
                </div>

                <div className="flex flex-col justify-center">
                  <h4 className="font-bold text-lg mb-6 font-en-body text-primary">{t("Readiness Breakdown")}</h4>
                  <div className="space-y-4">
                    {result?.readiness_breakdown && Object.entries(result.readiness_breakdown)
                      .filter(([scope]) => scope.toLowerCase().includes('scope'))
                      .map(([scope, value], index) => {
                        const colors = [
                          'var(--success)',
                          'var(--warning)',
                          'var(--success)',
                          'var(--danger)'
                        ];
                        const color = colors[index % 4];
                        const percentValue = typeof value === 'number' ? value : 0;
                        return (
                          <div key={scope}>
                            <div className="flex justify-between mb-2">
                              <span className="text-sm font-medium font-en-body text-text-muted">{t(scope)}</span>
                              <span className="text-sm font-en-body text-text-muted">{percentValue}%</span>
                            </div>
                            <div className="relative h-2.5 overflow-hidden rounded-full bg-bg-4">
                              <div
                                className="h-full transition-all duration-500 bg-text"
                                style={{
                                  width: `${percentValue}%`,
                                  backgroundColor: color
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}

                    {result?.readiness_breakdown?.additional_readiness &&
                      Object.entries(result.readiness_breakdown.additional_readiness)
                        .filter(([scope]) => scope.toLowerCase().includes('governance'))
                        .map(([scope, value]) => {
                          const percentValue = typeof value === 'number' ? value : 0;
                          return (
                            <div key={scope}>
                              <div className="flex justify-between mb-2">
                                <span className="text-sm font-medium font-en-body text-text-muted">{t(scope)}</span>
                                <span className="text-sm font-en-body text-text-muted">{percentValue}%</span>
                              </div>
                              <div className="relative h-2.5 overflow-hidden rounded-full bg-bg-4">
                                <div
                                  className="h-full transition-all duration-500 bg-text"
                                  style={{
                                    width: `${percentValue}%`,
                                    backgroundColor: 'var(--danger)'
                                  }}
                                />
                              </div>
                            </div>
                          );
                        })}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border-subtle">
            <CardContent className="pt-6">
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                  <XAxis
                    dataKey="year"
                    stroke="var(--text-muted)"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis
                    stroke="var(--text-muted)"
                    style={{ fontSize: '12px' }}
                    label={{ value: t('% Reduction'), angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--bg-2)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '8px'
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    stroke="var(--primary-main)"
                    strokeWidth={2}
                    name={t("Actual")}
                    dot={{ fill: 'var(--primary-main)', r: 4 }}
                    connectNulls
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="var(--warning)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name={t("Target Pathway")}
                    dot={{ fill: 'var(--warning)', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-3 gap-4">
            <Card className="border-border-subtle p-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-text font-en-body">
                  {t("Reduction vs Baseline")}
                </p>
                <div className="text-2xl text-primary-main font-bold font-en-body">{metrics.reductionVsBaseline}%</div>
                <div className="h-2 bg-bg-4 rounded-full overflow-hidden border border-border-subtle">
                  <div
                    className="h-full transition-all duration-500 bg-primary"
                    style={{
                      width: `${metrics.reductionVsBaseline}%`
                    }}
                  />
                </div>
              </div>
            </Card>

            <Card className="border-border-subtle p-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-text font-en-body">
                  {t("Target Alignment")}
                </p>
                <div className="text-2xl font-bold text-primary-main font-en-body">{metrics.targetAlignment}%</div>
                <div className="h-2 bg-bg-4 rounded-full overflow-hidden border border-border-subtle">
                  <div
                    className="h-full transition-all duration-500 bg-primary"
                    style={{
                      width: `${Math.min(metrics.targetAlignment, 100)}%`,
                    }}
                  />
                </div>
              </div>
            </Card>

            <Card className="border-border-subtle p-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-text font-en-body">
                  {t("Implementation Progress")}
                </p>
                <div className="text-2xl font-bold text-primary-main font-en-body">{metrics.implementationProgress}%</div>
                <div className="h-2 bg-bg-4 rounded-full overflow-hidden border border-border-subtle">
                  <div
                    className="h-full transition-all duration-500 bg-primary"
                    style={{
                      width: `${metrics.implementationProgress}%`
                    }}
                  />
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}
    </>
  );
};

export default PlannerAssessment;