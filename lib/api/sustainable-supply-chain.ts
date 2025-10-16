import Request from './request';

export interface Supplier {
  name: string;
  sector: string;
  size: string;
  location: string;
  relationship: string;
  email: string;
}



interface FormState {
  type: string;
  framework: string;
  supplier: Supplier;

}

class SustainableSupplyChain {

  async createInternalAssessment(data :FormState) {
    return Request.get('/sustainable-supply-chain', data);
  }
}

export default SustainableSupplyChain;