export interface DashboardType {
  ticketConstraints?: {
    priority: string;
    total: number;
  };
  ticketMontlyCharts?: {
    month: string;
    ticketStatus: {
      status: string;
      total: number;
    };
  };
  ticketStatusPieCharts?: {
    status: string;
    total: number;
  };
  ticketRegionCharts?: {
    name: string;
    total: number;
  };
  ticketBranchCharts?: {
    name: string;
    total: number;
  };
}
