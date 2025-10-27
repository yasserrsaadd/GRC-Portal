export interface Committee {
  id: string;
  name: string;
  type: string;
  icon: string;
  frequency: string;
  chair: string;
  members: string[];
  confidentiality: string;
  description: string;
}

export interface Document {
  id: string;
  name: string;
  description: string;
  file: File;
  committeeId: string;
  size: number;
  pages: number;
  uploadDate: Date;
}
