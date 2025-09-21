export interface ApiData<T = null> {
  success: boolean;
  status: number;
  message?: string;
  details?: any;
  data?: T;
}
