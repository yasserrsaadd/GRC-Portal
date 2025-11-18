import Request from './request';

class PCAF {
  async getProfileAnalysis() {
    const response = await Request.get('https://pcaf-api-staging.azurewebsites.net/profile-analysis/financed-emissions');
    return response;
  }

  async equityCorporateBonds(data: any) {
    const response = await Request.post('https://pcaf-api-staging.azurewebsites.net/equity-corporate-bonds', data);
    return response.data;
  }

  async businessLoans(data: any) {
    const response = await Request.post('https://pcaf-api-staging.azurewebsites.net/business-loans', data);
    return response;
  }

  async realEstate(data: any) {
    const response = await Request.post('https://pcaf-api-staging.azurewebsites.net/real-estate', data);
    return response;
  }

  async projectFinance(data: any) {
    const response = await Request.post('https://pcaf-api-staging.azurewebsites.net/project-finance', data);
    return response;
  }

  async sovereignBonds(data: any) {
    const response = await Request.post('https://pcaf-api-staging.azurewebsites.net/sovereign-bonds', data);
    return response;
  }

  async getSovereignBondsCountries() {
    const response = await Request.get('https://pcaf-api-staging.azurewebsites.net/sovereign-bonds/countries');
    return response;
  }

  async motorVehicleLoans(data: any) {
    const response = await Request.post('pcaf/motor-vehicle-loans', data);
    return response;
  }

}

export default PCAF;
