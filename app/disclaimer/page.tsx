import DisclaimerHero from "@/components/disclaimer/DisclaimerHero";
import DisclaimerSec from "@/components/disclaimer/DisclaimerSection";


export default function Disclaimer() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <DisclaimerHero />
      <DisclaimerSec />
    </div>
  );
}
