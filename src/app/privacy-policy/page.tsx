import type { Metadata } from "next";
import PrivacyPolicy from "@/components/legal/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Privacy Policy | zeelead — Institute of Advanced Learning",
  description:
    "Read the Privacy Policy for Zeelead Institute of Advanced Learning in Manjeri, Kerala.",
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicy />;
}