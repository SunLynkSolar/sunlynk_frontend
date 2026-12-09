import SolutionDetail, { getSolutionMetadata } from "@/components/SolutionDetail";

export const metadata = getSolutionMetadata("on-grid-solar");

export default function Page() {
  return <SolutionDetail slug="on-grid-solar" />;
}
