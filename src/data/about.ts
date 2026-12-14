import { FileText, Headset, Lock, Microscope, ShieldCheck, Truck, type LucideIcon } from "lucide-react";
import distribution from "@/assets/process/distribution.jpg";
import documentation from "@/assets/process/documentation.jpg";
import sourcing from "@/assets/process/sourcing.jpg";
import verification from "@/assets/process/verification.jpg";

export const aboutStats = [
  { value: "60+", label: "Peptide Products" },
  { value: "500+", label: "Research Institutions" },
  { value: "99%", label: "Average Purity" },
  { value: "100%", label: "COA Coverage" },
];

export const missionParagraphs = [
  "AminomaxPro was founded with a singular mission: to provide research institutions with the highest quality peptides backed by rigorous third-party testing and complete documentation. We believe that scientific progress depends on reliable, pure research materials.",
  "Every peptide in our catalog undergoes comprehensive quality testing including HPLC purity analysis, mass spectrometry identity confirmation, and endotoxin testing. We supply only to verified research institutions, universities, pharmaceutical companies, and licensed laboratories.",
];

export const aboutValues: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Microscope, title: "Scientific Integrity", text: "We maintain the highest standards of scientific accuracy in all our products and documentation. Every claim is backed by independent laboratory data." },
  { icon: ShieldCheck, title: "Quality Assurance", text: "Our multi-stage quality control process ensures every peptide meets or exceeds purity specifications. No product ships without a verified COA." },
  { icon: FileText, title: "Full Transparency", text: "Complete Certificate of Analysis documentation for every product, every batch. We believe researchers deserve full visibility into what they’re working with." },
  { icon: Lock, title: "Verified Access", text: "We supply only to verified research institutions. Our registration process ensures our products reach legitimate researchers." },
  { icon: Truck, title: "Reliable Supply", text: "Cold-chain shipping and careful packaging ensure your peptides arrive in perfect condition, ready for research." },
  { icon: Headset, title: "Research Support", text: "Our team of scientists is available to assist with technical questions, reconstitution guidance, and research protocol support." },
];

export const aboutProcess = [
  { title: "Sourcing", text: "We work with vetted suppliers specializing in research-grade compounds.", image: sourcing },
  { title: "Verification", text: "Each batch is tested using analytical methods such as HPLC.", image: verification },
  { title: "Documentation", text: "COAs are provided for transparency and verification.", image: documentation },
  { title: "Distribution", text: "Products are securely packaged and stored for research integrity.", image: distribution },
];
