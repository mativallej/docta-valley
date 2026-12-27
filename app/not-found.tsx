import Link from 'next/link';
import MessagePage from '@/features/message-page';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <MessagePage
      title="404"
      text="Esta página no existe o cambió de lugar."
      action={
        <Button size="lg" className="h-12" asChild>
          <Link href="/">Volver al inicio</Link>
        </Button>
      }
    />
  );
}
