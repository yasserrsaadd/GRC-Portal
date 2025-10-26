import Request from './request';

class PCAF {
  async equityCorporateBonds(data: any) {
    const response = await Request.post('/pcaf/equity-corporate-bonds', data);
    console.log("This the response data", response)
    return response.data;    
  }
}

export default PCAF;
