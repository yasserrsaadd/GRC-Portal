
export type Status = "Received" | "Sent" | "Ready" | "Pending";

export type Supplier = {
  readonly id: string;
  readonly name: string;
  readonly contact: string;
  readonly region: string;
  readonly sector: string;
  readonly status: Status;
  readonly emissions: number;
};

export const STATUS_OPTIONS: ReadonlyArray<Status> = [
  "Ready",
  "Sent",
  "Received",
  "Pending",
] as const;

export type InvitationStatus =
  | "Pending"
  | "Sent"
  | "Accepted"
  | "Declined"
  | "Bounced"
  | "Failed"
  | "Canceled"
  | (string & {});

export type ApiSupplier = {
  readonly id: string;
  readonly organization_id: string;
  readonly user_id: string;
  readonly name: string;
  readonly email: string;
  readonly region: string;
  readonly sector: string;
  readonly category: string;
  readonly service: string;

  readonly invitation_status: InvitationStatus;
  readonly invitation_sent_at: string | null;
  readonly invitation_accepted_at: string | null;

  readonly from_contact_date: string | null;
  readonly to_contact_date: string | null;

  readonly ai_emission: number | null;
  readonly actual_emission: number | null;
  readonly confidence: number | null;

  readonly created_at: string;
  readonly updated_at: string;
};

export interface ApiSuppliersResponse {
  data: {
    suppliers: ApiSupplier[];
    total_actual_emission: number;
    total_ai_estimated_emission: number;
    total_data_received: number;
    total_suppliers: number;
  };
}


export type SupplierEstimate = {
  id: string;
  supplier: string;
  region: string;
  sector: string;
  aiEstimate: number;
  confidence: number;
};

export type EmissionsEstimatorProps = {
  endpoint?: string;
  initialData?: ReadonlyArray<SupplierEstimate>;
  className?: string;
};

