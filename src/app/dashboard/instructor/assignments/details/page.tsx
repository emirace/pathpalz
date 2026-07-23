import { Suspense } from "react";
import AssignmentDetailsClient from "@/components/training/instructor/AssignmentDetailsClient";

export default function AssignmentDetailsPage() {
  return (
    <Suspense fallback={null}>
      <AssignmentDetailsClient />
    </Suspense>
  );
}
