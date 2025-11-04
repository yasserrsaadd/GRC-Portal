import Request from './request';

class PCAF {
  async equityCorporateBonds(data: any) {
    const response = await Request.post('/pcaf/equity-corporate-bonds', data);
    console.log("This the response data", response)
    return response.data;    
  }

  async businessLoans(data: any) {
    const response = await Request.post('/pcaf/business-loans', data);
    return response.data;    
  }

  async realEstate(data: any) {
    const response = await Request.post('/pcaf/real-estate', data);
    return response.data;    
  }

  async projectFinance(data: any) {
    const response = await Request.post('/pcaf/project-finance', data);
    return response;
  }


}

export default PCAF;
