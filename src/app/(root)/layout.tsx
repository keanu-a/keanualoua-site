import Footer from '@/components/Footer';
import Nav from '@/components/Nav';

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Nav />
      <div className="pt-24 md:pt-28">{children}</div>
      <Footer />
    </>
  );
}
