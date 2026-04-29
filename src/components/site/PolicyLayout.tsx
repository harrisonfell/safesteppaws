import { type ReactNode } from "react";

export function PolicyLayout({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="container-tight py-16 sm:py-20">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="font-serif text-4xl sm:text-5xl mt-3 text-balance leading-tight">
        {title}
      </h1>
      <div className="mt-10 prose prose-sage max-w-prose text-ink/85 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-sage-dark [&_h3]:font-serif [&_h3]:text-xl [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-sage-dark [&_p]:mt-3 [&_p]:leading-relaxed [&_ul]:mt-3 [&_ul]:space-y-2 [&_li]:list-disc [&_li]:ml-5 [&_a]:text-sage-mid [&_a]:underline-offset-4 hover:[&_a]:underline">
        {children}
      </div>
    </article>
  );
}
