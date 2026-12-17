import CertificateHero from "@/components/certificates/CertificateHero";
import CertificateSection from "@/components/certificates/CertificateSection";


export default function Certificates() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <CertificateHero />
      <CertificateSection />
    </div>
  );
}
