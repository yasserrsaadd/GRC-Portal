import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import { IRisk } from '@/lib/types/integrated-risk-iro.types';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ALERT_MESSAGES, defaultFormValues, ROUTES } from '../constants/riskFormConstants';
import { IROAssessmentFormData, iroAssessmentFormSchema } from '../riskFormSchema';
import { convertFormDataToRisk, convertRiskToFormData } from '../utils/riskFormUtils';

interface UseRiskFormProps {
  mode: 'view' | 'edit' | 'add';
  riskId?: string;
}

/**
 * Custom hook for managing risk form state and operations
 */
export const useRiskForm = ({ mode, riskId }: UseRiskFormProps) => {
  const [risks, setRisks] = useState<IRisk[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const { addAlert } = useAlert();
  const router = useRouter();

  // Initialize React Hook Form
  const methods = useForm<IROAssessmentFormData>({
    resolver: zodResolver(iroAssessmentFormSchema),
    mode: 'onChange',
    defaultValues: defaultFormValues,
  });

  const isViewMode = mode === 'view';

  /**
   * Get all risks
   */
  const getRisks = async () => {
    setLoading(true);
    try {
      const res = await Requests.S3.getAllRisks('');
      console.log('🚀 ~ getRisks ~ res:', res);
      if (res) {
        setRisks(res);
      }
    } catch (er) {
      addAlert(ALERT_MESSAGES.LOAD_ERROR);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Load existing risk data if in edit or view mode
   */
  const loadRiskData = async (id: string) => {
    setLoading(true);
    try {
      const risk: IRisk = await Requests.S3.getRiskById(id);
      console.log('🚀 ~ loadRiskData ~ risk:', risk);

      // Check if the API returned an error or null/undefined
      if (!risk || !risk.id) {
        addAlert(ALERT_MESSAGES.RISK_NOT_FOUND);
        router.push(ROUTES.RISK_ASSESSMENT);
        return;
      }

      // Convert risk data to form format and reset form
      const formData = convertRiskToFormData(risk);
      methods.reset(formData);
    } catch (error) {
      console.error('Error loading risk:', error);
      addAlert(ALERT_MESSAGES.LOAD_FAILED);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Submit form data
   */
  const onSubmit = async (data: IROAssessmentFormData) => {
    console.log('Form submitted:', data);
    console.log('submited ================');

    // Prepare data according to new IRisk interface with proper enum types
    const riskData = convertFormDataToRisk(data, riskId, mode);

    setLoading(true);
    try {
      if (mode === 'edit' && riskId) {
        // await Requests.S3.updateRisk(riskId, riskData);
        console.log('Updating risk:', riskData);
      } else {
        await Requests.S3.createRisk(riskData as IRisk);
      }

      addAlert(ALERT_MESSAGES.SAVE_SUCCESS(mode));
      router.push(ROUTES.RISK_ASSESSMENT);
    } catch (error) {
      addAlert(ALERT_MESSAGES.SAVE_FAILED);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Save draft
   */
  // const onSaveDraft = async () => {
  //   const data = methods.getValues();
  //   console.log('Saving draft:', data);
  //   // TODO: Implement draft save logic
  //   addAlert(ALERT_MESSAGES.DRAFT_SAVED);
  // };

  // Load risks on component mount
  useEffect(() => {
    console.log('Component mounted');
  }, []);

  // Load existing risk data if in edit or view mode
  useEffect(() => {
    if (riskId && riskId !== 'add-risk-form' && mode !== 'add') {
      loadRiskData(riskId);
    }
  }, [riskId, mode]);

  return {
    methods,
    risks,
    loading,
    isViewMode,
    onSubmit,
    // onSaveDraft,
  };
};
