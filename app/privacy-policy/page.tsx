import PrivacyPolicyHero from "@/components/privacy-policy/PrivacyPolicyHero";
import PrivacyPolicySec from "@/components/privacy-policy/PrivacyPolicySec";


export default function PrivacyPolicy() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <PrivacyPolicyHero />
      <PrivacyPolicySec />
    </div>
  );
}
