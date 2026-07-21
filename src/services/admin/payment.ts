import { IEnrollment } from "@/types/training/enrollments";
import { IManualVerifyPaymentRequest } from "@/types/training/payments";
import { trainingClient } from "../api";

export const getPayments = async (): Promise<IEnrollment[]> => {
  const response = await trainingClient.get("/admin/payments");
  return response.data;
};

export const manualVerifyPayment = async (
  data: IManualVerifyPaymentRequest,
): Promise<{ message: string }> => {
  const response = await trainingClient.post(
    "/admin/payments/manual-verify",
    data,
  );
  return response.data;
};
