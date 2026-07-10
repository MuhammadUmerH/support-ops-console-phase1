import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createEscalation,
  getPendingEscalations,
  getEscalations,
  getEscalation,
  approveEscalation,
  rejectEscalation,
} from "../api/escalations";

export function usePendingEscalations() {
  return useQuery({
    queryKey: ["pending-escalations"],
    queryFn: getPendingEscalations,
  });
}

export function useEscalations() {
  return useQuery({
    queryKey: ["escalations"],
    queryFn: getEscalations,
  });
}

export function useEscalation(id: string) {
  return useQuery({
    queryKey: ["escalation", id],
    queryFn: () => getEscalation(id),
    enabled: !!id,
  });
}

export function useCreateEscalation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createEscalation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });

      queryClient.invalidateQueries({
        queryKey: ["escalations"],
      });

      queryClient.invalidateQueries({
        queryKey: ["pending-escalations"],
      });

      queryClient.invalidateQueries({
        queryKey: ["conversations"],
      });
    },
  });
}

export function useApproveEscalation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: approveEscalation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["escalations"],
      });

      queryClient.invalidateQueries({
        queryKey: ["pending-escalations"],
      });

      queryClient.invalidateQueries({
        queryKey: ["escalation"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });
}

export function useRejectEscalation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: rejectEscalation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["escalations"],
      });

      queryClient.invalidateQueries({
        queryKey: ["pending-escalations"],
      });

      queryClient.invalidateQueries({
        queryKey: ["escalation"],
      });

      queryClient.invalidateQueries({
        queryKey: ["dashboard"],
      });
    },
  });
}
