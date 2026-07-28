"use client";

import { usePathname } from "next/navigation";
import { TrainingProvider, useTraining } from "@/context/TrainingContext";
import ApplicationModal from "@/components/training/ApplicationModal";
import { AssessmentPopup } from "@/components/layout/AssessmentPopup";

export default function TrainingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <TrainingProvider>
      <TrainingLayoutInner>{children}</TrainingLayoutInner>
    </TrainingProvider>
  );
}

function TrainingLayoutInner({ children }: { children: React.ReactNode }) {
  const { isModalOpen, modalTab, closeModal } = useTraining();
  const pathname = usePathname();

  // Not on the post-payment success page — they've already chosen a track.
  const showAssessmentPopup = !pathname?.startsWith("/training/success");

  return (
    <>
      <main className="flex-1">{children}</main>
      <ApplicationModal
        isOpen={isModalOpen}
        onClose={closeModal}
        defaultTab={modalTab}
      />
      {showAssessmentPopup && <AssessmentPopup />}
    </>
  );
}
