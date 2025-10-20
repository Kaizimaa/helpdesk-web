export interface TicketsType {
  no?: number;
  id?: number;
  ticketNumber?: string;
  regionId?: number;
  branchId?: number;
  departmentId?: number;
  categoryId?: number;
  description?: string;
  status?: number;
  targetCompletion?: string;
  timeCompletion?: string; //
  commentCompletion?: string; //
  processBy?: number;
  processAt?: string; //
  requesterNip?: string;
  requester_email?: string;
  is_external?: number;
  createdAt?: string; //
  updatedAt?: string; //
}
