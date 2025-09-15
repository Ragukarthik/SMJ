export interface LoginResponse {
  success: boolean;
  message?: string;
  data?: {
    userId: string;
    name: string;
    mobileNumber: string;
  };
}

export interface RateData {
  goldRate: string;
  silverRate: string;
  lastUpdated: string;
}