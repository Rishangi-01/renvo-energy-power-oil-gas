import TermsConditionSec from "@/components/terms-and-conditions/TermsConditionSec";
import TermsConditionsHero from "@/components/terms-and-conditions/TermsConditionsHero";


export default function TermsConditions() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <TermsConditionsHero />
      <TermsConditionSec />
    </div>
  );
}
