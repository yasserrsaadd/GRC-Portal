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
  // Optional fields for document details
  status?: string;
  confidentiality?: string;
  readingDeadline?: Date;
  category?: string;
  tags?: string[];
  uploadedBy?: string;
}

export interface Meeting {
  year: string;
  date: string;
  title: string;
}

export interface GovernanceDoc {
  title: string;
}

export interface TabData {
  id: string;
  title: string;
  nextMeetingDate: string;
  meetings: Meeting[];
  governanceDocs: GovernanceDoc[];
}

export interface CardItem {
  title: string;
  subtitle?: string;
}
