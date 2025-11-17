import Requests from '@/lib/api';
import { create } from 'zustand';

export type RatingType =
  | 'Conforms'
  | 'Generally Conforms'
  | 'Partially Conforms'
  | 'Does Not Conform'
  | 'Not Assessed';

export interface Principle {
  principle: string;
  topic: string;
  rating: RatingType | '';
  evidence: string[];
  notes: string;
  evidenceFile?: File | null;
  evidenceUrl?: string;
}

export interface Outcome {
  id: string;
  outcome: string;
  outcome_description: string;
  principles: Principle[];
}

export interface AssessmentData {
  assessment: Outcome[];
  metadata: {
    name: string;
    title: string;
    updated: string;
    version: string;
  };
}

export interface PerformanceData {
  conformance: number;
  id: string;
  outcome: string;
  outcome_description: string;
}

export interface UKCodeState {
  framework: AssessmentData | null;
  currentAssessment: AssessmentData | null;
  assessmentMode: 'new' | 'edit' | null;
  editingAssessmentId: number | null;
  performanceData: PerformanceData[] | null;
  isLoadingFramework: boolean;
  isSubmitting: boolean;
  fetchFramework: () => Promise<void>;
  createNewAssessment: () => void;
  loadAssessmentForEdit: (id: number) => Promise<void>;
  updatePrinciple: (
    outcomeId: string,
    principleIndex: number,
    field: keyof Principle,
    value: any,
  ) => void;
  submitAssessment: () => Promise<void>;
  clearAssessment: () => void;
  reset: () => void;
}

const useUKCodeStore = create<UKCodeState>((set, get) => ({
  framework: null,
  currentAssessment: null,
  assessmentMode: null,
  editingAssessmentId: null,
  performanceData: null,
  isLoadingFramework: false,
  isSubmitting: false,

  fetchFramework: async () => {
    set({ isLoadingFramework: true });
    try {
      const response = await Requests.QaManagement.getCPAFramework();
      set({ framework: response, isLoadingFramework: false });
    } catch (error) {
      console.error('Error fetching framework:', error);
      set({ isLoadingFramework: false });
      throw error;
    }
  },

  createNewAssessment: () => {
    const { framework } = get();
    if (!framework) return;
    const newAssessment: AssessmentData = JSON.parse(JSON.stringify(framework));
    set({
      currentAssessment: newAssessment,
      assessmentMode: 'new',
      editingAssessmentId: null,
      performanceData: null,
    });
  },

  loadAssessmentForEdit: async (id: number) => {
    set({ isLoadingFramework: true });
    try {
      const response = await Requests.QaManagement.getCPAAssessmentById(id);
      const performanceData = response.performance || null;
      const responseData = response.data || response;

      const assessmentData: AssessmentData = {
        assessment: responseData.assessment || [],
        metadata: responseData.metadata || {},
      };

      // Map the assessment data
      assessmentData.assessment = assessmentData.assessment.map((outcome: any) => ({
        ...outcome,
        principles: outcome.principles.map((principle: any) => ({
          ...principle,
          evidenceFile: null,
          evidenceUrl: principle.evidenceUrl || '',
          evidence: Array.isArray(principle.evidence) ? principle.evidence : [],
        })),
      }));

      console.log('Final Performance Data being set:', performanceData);

      set({
        currentAssessment: assessmentData,
        assessmentMode: 'edit',
        editingAssessmentId: id,
        performanceData: performanceData,
        isLoadingFramework: false,
      });
    } catch (error) {
      console.error('Error loading assessment:', error);
      set({ isLoadingFramework: false });
      throw error;
    }
  },

  updatePrinciple: (outcomeId, principleIndex, field, value) => {
    const { currentAssessment } = get();
    if (!currentAssessment) return;
    const updatedAssessment = { ...currentAssessment };
    const outcomeIndex = updatedAssessment.assessment.findIndex((o) => o.id === outcomeId);
    if (outcomeIndex === -1) return;
    const updatedPrinciples = [...updatedAssessment.assessment[outcomeIndex].principles];
    updatedPrinciples[principleIndex] = {
      ...updatedPrinciples[principleIndex],
      [field]: value,
    };
    updatedAssessment.assessment[outcomeIndex] = {
      ...updatedAssessment.assessment[outcomeIndex],
      principles: updatedPrinciples,
    };
    set({ currentAssessment: updatedAssessment });
  },

  submitAssessment: async () => {
    const { currentAssessment, assessmentMode, editingAssessmentId } = get();
    if (!currentAssessment) return;
    set({ isSubmitting: true });
    try {
      if (assessmentMode === 'edit' && editingAssessmentId) {
        await Requests.QaManagement.updateCpaAssessmentById(currentAssessment, editingAssessmentId);
      } else {
        await Requests.QaManagement.submitCpaAssessment(currentAssessment);
      }
      set({
        isSubmitting: false,
        currentAssessment: null,
        assessmentMode: null,
        editingAssessmentId: null,
        performanceData: null,
      });
    } catch (error) {
      console.error('Error submitting assessment:', error);
      set({ isSubmitting: false });
      throw error;
    }
  },

  clearAssessment: () => {
    set({
      currentAssessment: null,
      assessmentMode: null,
      editingAssessmentId: null,
      performanceData: null,
    });
  },

  reset: () => {
    set({
      framework: null,
      currentAssessment: null,
      assessmentMode: null,
      editingAssessmentId: null,
      isLoadingFramework: false,
      isSubmitting: false,
      performanceData: null,
    });
  },
}));

export default useUKCodeStore;
