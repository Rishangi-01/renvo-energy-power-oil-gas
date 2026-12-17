import GetAQuoteSec from "@/components/get-a-quote/GetQuoteSection";
import GetQuoteHero from "@/components/get-a-quote/GetQuoteHero";


export default function GetQuote() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <GetQuoteHero />
      <GetAQuoteSec />
    </div>
  );
}
