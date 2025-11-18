import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import { IRisk } from '@/lib/types/integrated-risk-iro.types';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRiskStore } from '../../store';
import { ALERT_MESSAGES, defaultFormValues, ROUTES } from '../constants/riskFormConstants';
import { IROAssessmentFormData, iroAssessmentFormSchema } from '../riskFormSchema';
import {
  convertFormDataToRisk,
  convertRiskToFormData,
  convertToFormData,
} from '../utils/riskFormUtils';

interface UseRiskFormProps {
  mode: 'view' | 'edit' | 'add';
  riskId?: string;
}

/**
 * Custom hook for managing risk form state and operations
 */
export const useRiskFormHook = ({ mode, riskId }: UseRiskFormProps) => {
  const [loading, setLoading] = useState<boolean>(false);
  const { addAlert } = useAlert();
  const router = useRouter();
  const { attachments, setAttachments } = useRiskStore();

  // Initialize React Hook Form
  const methods = useForm<IROAssessmentFormData>({
    resolver: zodResolver(iroAssessmentFormSchema),
    mode: 'onChange',
    defaultValues: defaultFormValues,
  });

  const isViewMode = mode === 'view';

  /**
   * Load existing risk data if in edit or view mode
   */
  const loadRiskData = async (id: string) => {
    setLoading(true);
    try {
      const response = await Requests.S3.getRiskById(id);

      // Check if the response is an error object (axios error)
      if (response && typeof response === 'object' && 'response' in response) {
        addAlert(ALERT_MESSAGES.LOAD_FAILED);
        router.push(ROUTES.RISK_ASSESSMENT);
        return;
      }

      // Extract the actual risk data from the response
      const risk = response?.data || response;

      // Check if the API returned valid risk data
      if (!risk || !risk.id) {
        addAlert(ALERT_MESSAGES.RISK_NOT_FOUND);
        router.push(ROUTES.RISK_ASSESSMENT);
        return;
      }

      // Convert risk data to form format and reset form
      const formData = convertRiskToFormData(risk);
      console.log('🚀 ~ loadRiskData ~ formData:', formData);

      // Reset form with the converted data
      methods.reset(formData);
      console.log('🚀 ~ Form reset completed');
    } catch (error) {
      console.error('Error loading risk:', error);
      addAlert(ALERT_MESSAGES.LOAD_FAILED);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle validation errors
   */
  const handleValidationError = (errors: any) => {
    addAlert({
      type: 'error',
      title: 'Please check all required fields and correct any errors before submitting.',
      duration: 5000,
    });
  };

  /**
   * Submit form data
   */
  const onSubmit = async (data: IROAssessmentFormData) => {
    let riskData;
    if (attachments.length > 0) {
      riskData = convertToFormData(data, attachments);
    } else {
      // Prepare data according to new IRisk interface with proper enum types
      console.log('🚀 ~ onSubmit ~ data:', data);
      riskData = convertFormDataToRisk(data, riskId, mode);
    }

    setLoading(true);
    try {
      let res: any;
      if (mode === 'edit' && riskId) {
        res = await Requests.S3.updateRisk(riskId, riskData);
        console.log('🚀 ~ onSubmit ~ res:', res);
        setAttachments([]);
      } else {
        res = await Requests.S3.createRisk(riskData as IRisk);
        console.log('🚀 ~ onSubmit ~ res:', res);
        setAttachments([]);
      }

      if (res.success) {
        addAlert(ALERT_MESSAGES.SAVE_SUCCESS(mode));
        router.push(ROUTES.RISK_ASSESSMENT);
      }
    } catch (error) {
      addAlert(ALERT_MESSAGES.SAVE_FAILED);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Load existing risk data if in edit or view mode
  useEffect(() => {
    if (riskId && riskId !== 'add-risk-form' && mode !== 'add') {
      loadRiskData(riskId);
    }
  }, [riskId, mode]);

  return {
    methods,
    loading,
    isViewMode,
    onSubmit,
    handleValidationError,
  };
};
