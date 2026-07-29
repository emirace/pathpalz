import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  adminGetMessageById,
  adminGetMessages,
  sendMessage,
} from "@/services/training/contact-us";
import { IContactUsRequest } from "@/types/training/contact-us";

export const useSendContactMessage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IContactUsRequest) => sendMessage(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contact-messages"] });
    },
  });
};

export const useAdminGetContactMessages = () => {
  return useQuery({
    queryKey: ["contact-messages"],
    queryFn: adminGetMessages,
    select: (data) => data.data,
  });
};

export const useAdminGetContactMessageById = (id: string) => {
  return useQuery({
    queryKey: ["contact-message", id],
    queryFn: () => adminGetMessageById(id),
    enabled: !!id,
    select: (data) => data.data,
  });
};
