import { create } from 'zustand';
import { Member, Access, fetchCompanyMembers, fetchCompanyAccess } from '@/services/companyService';

interface CompanyState {
  companyMembers: Member[];
  companyAccess: Access[];
  isLoading: boolean;
  hasFetched: boolean;
  fetchCompanyData: (token: string) => Promise<void>;
}

const useCompanyStore = create<CompanyState>((set, get) => ({
  companyMembers: [],
  companyAccess: [],
  isLoading: false,
  hasFetched: false,

  fetchCompanyData: async (token: string) => {
    if (get().hasFetched) return;

    set({ isLoading: true });

    try {
      const [membersData, accessData] = await Promise.all([
        fetchCompanyMembers(token),
        fetchCompanyAccess(token),
      ]);

      set({
        companyMembers: membersData,
        companyAccess: accessData,
        hasFetched: true,
        isLoading: false,
      });
    } catch (err) {
      console.error('Fetch error:', err);
      set({ isLoading: false });
    }
  },
}));

export default useCompanyStore;
