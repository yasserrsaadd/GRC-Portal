import { Request } from './request';

export class DocVault {
  async getDocument(fileId: string) {
    const response = await Request.get(`/docvault/api/v1/files/${fileId}/download`,
      undefined,
      { responseType: 'blob' }
    );
    return response.data;
  }

  async uploadFile(formData: FormData, fileName: string) {
    const response = await Request.post(`/docvault/api/v1/files/upload`,
        formData,
        {
          headers: {
            "Name": fileName,
          },
        }
    );
    return response.data;
  }

  async deleteFile(fileId: string) {
    const response = await Request.delete(`/docvault/api/v1/files/${fileId}`);
    return response.data;
  }

}

export default DocVault;
