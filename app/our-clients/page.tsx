import OurClientSec from "@/components/our-clients/OurClientSec";
import OurClientsHero from "@/components/our-clients/OurClientsHero";


export default function OurClients() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <OurClientsHero />
      <OurClientSec />
    </div>
  );
}
