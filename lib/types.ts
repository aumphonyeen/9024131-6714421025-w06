export type RequestStatus = "received" | "in_progress" | "completed" | "cancelled";

export type ServiceRequestInput = {
  requesterName: string;
  requesterId: string;
  requesterType: "student" | "staff" | "lecturer" | "external";
  faculty: string;
  department?: string;
  serviceType: "document" | "facility" | "it" | "academic" | "other";
  subject: string;
  description: string;
  preferredDate?: string;
  email: string;
  phone?: string;
};

export type ServiceRequest = ServiceRequestInput & {
  id: number;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
};
