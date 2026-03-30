import { useMutation } from "@tanstack/react-query";
import type { ParentPassBooking, ParticipantRegistration } from "../backend";
import { useActor } from "./useActor";

export function useSubmitParticipantRegistration() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (registration: ParticipantRegistration) => {
      if (!actor) throw new Error("Backend not connected");
      return actor.submitParticipantRegistration(registration);
    },
  });
}

export function useSubmitParentPassBooking() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (booking: ParentPassBooking) => {
      if (!actor) throw new Error("Backend not connected");
      return actor.submitParentPassBooking(booking);
    },
  });
}
