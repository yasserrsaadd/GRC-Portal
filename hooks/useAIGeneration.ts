/**
 * useAIGeneration Hook
 * Centralized hook for AI content generation across strategy management module
 */

'use client';

import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import { useState } from 'react';
import type { AIGenerationPayload, AIGenerationResponse } from '@/lib/types';

interface UseAIGenerationOptions {
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
}

export function useAIGeneration(options: UseAIGenerationOptions = {}) {
  const { addAlert } = useAlert();
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [data, setData] = useState<Record<string, any>>({});

  const generate = async (
    key: string,
    payload: AIGenerationPayload,
    apiMethod: keyof typeof Requests.GenAI = 'generateFindingsText'
  ) => {
    try {
      setLoading((prev) => ({ ...prev, [key]: true }));

      const response: AIGenerationResponse = await (Requests.GenAI[apiMethod] as any)(payload);

      setData((prev) => ({ ...prev, [key]: response }));

      if (options.onSuccess) {
        options.onSuccess(response);
      }

      return response;
    } catch (error) {
      console.error(`[useAIGeneration] Error generating ${key}:`, error);
      
      addAlert({
        type: 'error',
        title: 'Generation Failed',
        description: `Failed to generate ${key}. Please try again.`,
        duration: 5000
      });

      if (options.onError) {
        options.onError(error as Error);
      }

      throw error;
    } finally {
      setLoading((prev) => ({ ...prev, [key]: false }));
    }
  };

  const generateStrategies = async (payload: Omit<AIGenerationPayload, 'processor'>) => {
    return generate(
      'strategies',
      {
        processor: 'strategy_management_strategies',
        ...payload
      } as AIGenerationPayload,
      'generateStrategies'
    );
  };

  const generateMilestones = async (payload: Omit<AIGenerationPayload, 'processor'>) => {
    return generate(
      'milestones',
      {
        processor: 'strategy_management_milestones',
        ...payload
      } as AIGenerationPayload,
      'generateMilestones'
    );
  };

  const generateText = async (
    key: string,
    payload: Partial<AIGenerationPayload>,
    outputType?: 'refine' | 'lengthen' | 'shorten'
  ) => {
    const randomOption = outputType || ['refine', 'lengthen', 'shorten'][
      Math.floor(Math.random() * 3)
    ] as 'refine' | 'lengthen' | 'shorten';

    return generate(
      key,
      {
        processor: 'strategy_management_single',
        resources: {
          org_info: {
            company_name: 'test comp',
            annual_revenue_total: Math.floor(Math.random() * 8999) + 1001
          },
          ...payload.resources,
          output_type: randomOption
        }
      } as AIGenerationPayload,
      'generateFindingsText'
    );
  };

  return {
    loading,
    data,
    generate,
    generateStrategies,
    generateMilestones,
    generateText
  };
}
