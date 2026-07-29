import {
  IContactUsRequest,
  IContactUsResponse,
  IGetContactMessage,
  IGetContactMessages,
} from "@/types/training/contact-us";
import { trainingClient } from "../api";

export const sendMessage = async (
  data: IContactUsRequest,
): Promise<IContactUsResponse> => {
  const response = await trainingClient.post(`/contact-us`, data);
  return response.data;
};

export const adminGetMessages = async (): Promise<IGetContactMessages> => {
  const response = await trainingClient.get(
    `/contact-us/admin/contact-messages`,
  );
  return response.data;
};

export const adminGetMessageById = async (
  id: string,
): Promise<IGetContactMessage> => {
  const response = await trainingClient.get(
    `/contact-us/admin/contact-messages/${id}`,
  );
  return response.data;
};
