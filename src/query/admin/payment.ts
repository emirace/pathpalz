import { getPayments, manualVerifyPayment } from "@/services/admin/payment";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetPayments = () => {
  return useQuery({
    queryKey: ["admin-payments"],
    queryFn: getPayments,
  });
};

export const useManualVerifyPayment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: manualVerifyPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-payments"] });
      queryClient.invalidateQueries({ queryKey: ["enrollments"] });
    },
  });
};
