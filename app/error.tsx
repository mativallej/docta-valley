'use client';
import MessagePage from '@/features/message-page';
import { Button } from '@/components/ui/button';

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <MessagePage
      title="Algo falló"
      text="No pudimos cargar esta página. Probá de nuevo."
      action={
        <Button size="lg" className="h-12" onClick={reset}>
          Reintentar
        </Button>
      }
    />
  );
}
