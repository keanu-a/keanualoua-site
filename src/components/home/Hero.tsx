import Section from '@/components/Section';
import FadeRise from '@/components/ui/FadeRise';
import ScrollHint from '@/components/ui/ScrollHint';

export default function Hero() {
  return (
    <Section
      theme='ink'
      as='div'
      className='grid min-h-screen grid-cols-4 content-center gap-x-4 gap-y-10 md:grid-cols-12 md:gap-x-6 md:gap-y-16'
    >
      <h1 className='col-span-4 font-display text-mega font-black uppercase md:col-span-12'>
        <span className='reveal-rise block'>Keanu</span>
        <span
          className='reveal-rise block text-right'
          style={{ animationDelay: '120ms' }}
        >
          Aloua
        </span>
      </h1>

      <FadeRise
        delay={0.5}
        className='col-span-4 space-y-4 md:col-span-6 md:col-start-7 md:text-right'
      >
        <p className='text-lead text-muted-dark'>
          Full stack software engineer based in Las Vegas
        </p>
      </FadeRise>

      <FadeRise
        delay={0.8}
        className='col-span-4 flex md:col-span-12 md:justify-end'
      >
        <ScrollHint />
      </FadeRise>
    </Section>
  );
}
