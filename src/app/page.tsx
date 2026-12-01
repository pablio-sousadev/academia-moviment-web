import { SiteHeader } from '@/components/SiteHeader';
import { HeroSection } from '@/components/HeroSection';
import { CardioMatrixSection } from '@/components/CardioMatrixSection';
import { EstruturaBentoSection } from '@/components/EstruturaBentoSection';
import { PlanosSection } from '@/components/PlanosSection';
import { HorariosLocalizacaoSection } from '@/components/HorariosLocalizacaoSection';
import { SiteFooter } from '@/components/SiteFooter';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo">
        <HeroSection />
        <CardioMatrixSection />
        <EstruturaBentoSection />
        <PlanosSection />
        <HorariosLocalizacaoSection />
      </main>
      <SiteFooter />
    </>
  );
}
