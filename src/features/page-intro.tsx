interface PageIntroProps {
  title: string;
  text: string;
  action: React.ReactNode;
}

export default function PageIntro({ title, text, action }: PageIntroProps) {
  return (
    <div className="container px-4 pb-12 pt-[calc(var(--header-h)+3rem)] md:pb-20 md:pt-[calc(var(--header-h)+6rem)]">
      <h1 className="text-[clamp(2.75rem,11vw,10rem)] font-bold leading-[0.9] tracking-[-0.06em] text-[var(--primary)] md:-ml-[0.05em]">
        {title}
      </h1>
      <div className="mt-8 flex flex-col items-start gap-6 md:mt-12 md:flex-row md:items-end md:justify-between">
        <p className="max-w-[36ch] text-xl font-medium leading-snug text-[var(--fg)] md:text-2xl">{text}</p>
        {action}
      </div>
    </div>
  );
}
