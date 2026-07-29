export interface IContactUsRequest {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface IContactUsResponse {
  success: boolean;
  message: string;
}

export interface IContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  created_at: string;
  updated_at: string;
}

export interface IGetContactMessages {
  success: boolean;
  message: string;
  data: IContactMessage[];
}

export interface IGetContactMessage {
  success: boolean;
  message: string;
  data: IContactMessage;
}
