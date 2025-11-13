import Requests from '@/lib/api';
import { AssessmentData } from '@/lib/types/qaip.types';
import { create } from 'zustand';

interface GIASAssessmentStore {
  // State
  currentAssessment: AssessmentData | null;
  assessmentMode: 'new' | 'edit' | null;
  editingAssessmentId: number | null;
  performance: Array<{ id: string; conformance: number }> | null;
  isLoading: boolean;

  // Actions
  startNewAssessment: () => Promise<void>;
  startEditAssessment: (assessmentId: number) => Promise<void>;
  updateAssessment: (assessment: AssessmentData) => void;
  submitAssessment: () => Promise<void>;
  updateExistingAssessment: () => Promise<void>;
  resetAssessment: () => void;
  clearAssessment: () => void;
}

export const useGIASAssessmentStore = create<GIASAssessmentStore>((set, get) => ({
  // Initial state
  currentAssessment: null,
  assessmentMode: null,
  editingAssessmentId: null,
  performance: null,
  isLoading: false,

  // Start a new assessment - fetch the framework template
  startNewAssessment: async () => {
    set({ isLoading: true });
    try {
      const res = await Requests.QaManagement.getGIASFramework();

      const initialized: AssessmentData = {
        ...res,
        assessment: res.assessment.map((domain: any) => ({
          ...domain,
          rating: domain.rating || '',
          notes: domain.notes || '',
          evidenceFile: null,
          evidenceUrl: '',
          principles: (domain.principles || []).map((principle: any) => ({
            ...principle,
            standards: (principle.standards || []).map((std: any) => ({
              ...std,
              notes: std.notes || '',
              rating: std.rating || '',
              evidence: std.evidence || [],
              evidenceFile: null,
              evidenceUrl: '',
            })),
          })),
        })),
      };

      set({
        currentAssessment: initialized,
        assessmentMode: 'new',
        editingAssessmentId: null,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  // Start editing an existing assessment - fetch by ID
  startEditAssessment: async (assessmentId: number) => {
    set({ isLoading: true });
    try {
      const res = await Requests.QaManagement.getGIASAssessmentById(assessmentId);
      
     const performanceData = res.performance;

      const initialized: AssessmentData = {
        ...res,
        assessment: res.data.assessment.map((domain: any) => ({
          ...domain,
          rating: domain.rating || '',
          notes: domain.notes || '',
          evidenceFile: null,
          evidenceUrl: '',
          principles: (domain.principles || []).map((principle: any) => ({
            ...principle,
            standards: (principle.standards || []).map((std: any) => ({
              ...std,
              notes: std.notes || '',
              rating: std.rating || '',
              evidence: std.evidence || [],
              evidenceFile: null,
              evidenceUrl: '',
            })),
          })),
        })),
      };

      set({
        currentAssessment: initialized,
        assessmentMode: 'edit',
        editingAssessmentId: assessmentId,
        performance: performanceData,
        isLoading: false,
      });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  // Update the current assessment data
  updateAssessment: (assessment: AssessmentData) => {
    set({ currentAssessment: assessment });
  },

  // Submit a new assessment
  submitAssessment: async () => {
    const { currentAssessment } = get();
    if (!currentAssessment) throw new Error('No assessment to submit');

    set({ isLoading: true });
    try {
      const payload = {
        metadata: currentAssessment.metadata,
        assessment: currentAssessment.assessment.map((domain) => {
          const { principles, evidenceFile, evidenceUrl, ...rest } = domain;
          return {
            ...rest,
            principles: principles.map((principle) => ({
              principle: principle.principle,
              principle_description: principle.principle_description,
              principle_assessment: principle.principle_assessment,
              standards: principle.standards.map((std) => ({
                standard: std.standard,
                standard_description: std.standard_description,
                rating: std.rating || '',
                notes: std.notes || '',
                evidence: [],
              })),
            })),
          };
        }),
      };

      await Requests.QaManagement.submitAssessment(payload);
      set({ isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  // Update an existing assessment
  updateExistingAssessment: async () => {
    const { currentAssessment, editingAssessmentId } = get();
    if (!currentAssessment || !editingAssessmentId) {
      throw new Error('No assessment to update');
    }

    set({ isLoading: true });
    try {
      const payload = {
        metadata: currentAssessment.metadata,
        assessment: currentAssessment.assessment.map((domain) => {
          const { principles, evidenceFile, evidenceUrl, ...rest } = domain;
          return {
            ...rest,
            principles: principles.map((principle) => ({
              principle: principle.principle,
              principle_description: principle.principle_description,
              principle_assessment: principle.principle_assessment,
              standards: principle.standards.map((std) => ({
                standard: std.standard,
                standard_description: std.standard_description,
                rating: std.rating || '',
                notes: std.notes || '',
                evidence: [],
              })),
            })),
          };
        }),
      };

      await Requests.QaManagement.updateGIASAssessment(payload, editingAssessmentId);
      set({ isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  // Reset the assessment to its initial empty state
  resetAssessment: () => {
    set({
      currentAssessment: null,
      assessmentMode: null,
      editingAssessmentId: null,
    });
  },

  // Clear the assessment completely
  clearAssessment: () => {
    set({
      currentAssessment: null,
      assessmentMode: null,
      editingAssessmentId: null,
      isLoading: false,
    });
  },
}));
