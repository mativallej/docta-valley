import Header from '@/features/header';
import Footer from '@/features/footer';
import PageIntro from '@/features/page-intro';

export default function MessagePage(props: React.ComponentProps<typeof PageIntro>) {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageIntro {...props} />
      </main>
      <Footer />
    </>
  );
}
