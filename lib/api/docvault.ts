import { Request } from './request';

export class DocVault {
  async getDocument(fileId: string) {
    const response = await Request.get(`/docvault/files/${fileId}/download`,
      { responseType: 'blob' }
    );
    return response.data;
  }
}

export default DocVault;
