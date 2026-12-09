import SolutionDetail, { getSolutionMetadata } from "@/components/SolutionDetail";

export const metadata = getSolutionMetadata("hybrid-solar");

export default function Page() {
  return <SolutionDetail slug="hybrid-solar" />;
}
