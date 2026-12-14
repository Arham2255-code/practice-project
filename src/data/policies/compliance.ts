import { ArrowLeft, Ban, Building2, FileText, FlaskConical, Microscope, ScrollText, ShieldCheck } from "lucide-react";
import heroImage from "@/assets/heroes/compliance.jpg";
import type { PolicyContent } from "./types";

export const compliance: PolicyContent = {
  badge: "Compliance",
  badgeIcon: ShieldCheck,
  title: "Research Use Only",
  subtitle: "All AminomaxPro products are strictly for in vitro laboratory research. Not for human or animal use.",
  heroImage,
  notice: {
    tone: "danger",
    title: "Important Disclaimer",
    body: "**All products sold by AminomaxPro are for research use only.** They are not intended for human consumption, self-administration, diagnostic, or therapeutic use. These statements have not been evaluated by the FDA. By purchasing, you confirm you are a qualified researcher using these products solely for legitimate scientific research in a properly equipped laboratory.",
  },
  tags: [
    { icon: Microscope, label: "In Vitro Research Only" },
    { icon: Ban, label: "Not for Human Use" },
    { icon: FlaskConical, label: "Lab Use Only" },
    { icon: FileText, label: "COA Verified" },
    { icon: ShieldCheck, label: "HPLC Tested" },
    { icon: Building2, label: "Institutional Grade" },
  ],
  sections: [
    { title: "Research Use Only", body: "All products sold by AminomaxPro are intended exclusively for in vitro laboratory research purposes. These products are not approved, certified, or intended for use in humans or animals, including but not limited to diagnostic, therapeutic, prophylactic, or any clinical applications. By purchasing from AminomaxPro, you confirm that you are a qualified researcher or scientist using these products solely for legitimate scientific research." },
    { title: "Not for Human Consumption", body: "AminomaxPro products are strictly not for human consumption. Our peptides and research compounds have not been evaluated or approved by the U.S. Food and Drug Administration (FDA) or any other regulatory authority for safety or efficacy in humans. Any use of our products for human consumption, self-administration, or any non-research purpose is strictly prohibited and done entirely at the user's own risk." },
    { title: "Regulatory Compliance", body: "It is the sole responsibility of the purchaser to ensure that the acquisition, possession, and use of our products comply with all applicable federal, state, and local laws and regulations in their jurisdiction. AminomaxPro makes no representations regarding the legality of our products in any specific jurisdiction outside of their intended research use. Purchasers are responsible for obtaining any necessary permits, licenses, or approvals required by their institution or regulatory body." },
    { title: "Qualified Researchers Only", body: "Our products are sold exclusively to qualified researchers, scientists, and research institutions. By placing an order, you represent and warrant that you are at least 21 years of age, that you are a trained professional with the knowledge and facilities to handle research-grade compounds safely, and that you will use the products only in a properly equipped laboratory setting in accordance with all applicable safety guidelines." },
    { title: "Certificate of Analysis (COA)", body: "Every product sold by AminomaxPro is accompanied by a Certificate of Analysis (COA) confirming purity, identity, and batch-specific quality data verified by HPLC analysis and mass spectrometry. COAs are available for download in our COA Library. The COA is provided for research documentation purposes only and does not constitute a claim of suitability for any specific research application." },
    { title: "Handling & Safety", body: "All research compounds should be handled with appropriate care and in accordance with standard laboratory safety protocols. Researchers should consult the relevant Safety Data Sheet (SDS) before handling any compound. Proper personal protective equipment (PPE) including gloves, lab coat, and eye protection should be worn at all times. Products should be stored as directed on the product label and COA to maintain integrity." },
    { title: "Disclaimer of Liability", body: "AminomaxPro shall not be held liable for any injury, loss, damage, or adverse outcome resulting from the misuse, improper handling, or use of our products outside of their intended research purpose. By purchasing our products, you agree to indemnify and hold harmless AminomaxPro, its officers, employees, and agents from any claims, damages, or liabilities arising from your use of the products." },
    { title: "Institutional Use", body: "We strongly encourage all purchasers to operate within the framework of an accredited research institution or university. Institutional oversight, including Institutional Review Board (IRB) or Institutional Animal Care and Use Committee (IACUC) approval where applicable, is the responsibility of the researcher. AminomaxPro does not provide guidance on research protocols or experimental design." },
  ],
  linkCard: {
    title: "View Our COA Library",
    text: "Every product comes with a full Certificate of Analysis. Download batch-specific purity and identity data for your research records.",
    label: "COA Library",
    href: "/coas",
  },
  contact: {
    title: "Compliance Questions?",
    text: "For questions about regulatory compliance, institutional use, or product documentation, contact our team.",
    email: "cs@aminomaxpro.com",
  },
  bottomLinks: [
    { icon: ArrowLeft, label: "Back to Home", href: "/" },
    { icon: ScrollText, label: "Terms of Service", href: "/terms" },
    { icon: FileText, label: "COA Library", href: "/coas" },
  ],
};
