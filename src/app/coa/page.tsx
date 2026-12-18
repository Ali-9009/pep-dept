import CoALibrary from "@/components/coa/CoALibrary";

export const metadata = {
  title: "Certificates of Analysis",
  description:
    "Browse batch-specific Certificates of Analysis (COAs), laboratory reports, and analytical documentation for Pep Dept. research peptides.",
};

export default function CoAPage() {
  return <CoALibrary />;
}
