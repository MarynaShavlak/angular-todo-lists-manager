export interface MeResponse {
  data: {
    id: number;
    login: string;
    email: string;
  };
  messages: string[];
  fieldsErrors: string[];
  resultCode: number;
}

export interface LoginRequestData {
  email: string;
  password: string;
  rememberMe: boolean;
}
