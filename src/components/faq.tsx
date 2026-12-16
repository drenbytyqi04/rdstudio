const items = [
  {
    q: "How much does a website cost?",
    a: "It depends on the number of pages and features. A focused landing page costs far less than an online store with hundreds of products. After a short call we send a fixed price, so you know the full cost before we start.",
  },
  {
    q: "How long does a project take?",
    a: "A landing page usually takes 2 to 3 weeks. A full business website takes 4 to 8 weeks, and an online store 6 to 10. The biggest factor is how quickly content and feedback come in.",
  },
  {
    q: "Do you write the text and provide photos?",
    a: "We can. We write copy in Albanian, English or German, and we can organise a photoshoot or source licensed images if you don't have your own.",
  },
  {
    q: "Can I update the website myself?",
    a: "Yes. We set up an editor for the parts that change often, like products, news or team members, and show you how to use it.",
  },
  {
    q: "What happens after launch?",
    a: "We host the site, keep it updated and secure, and fix anything that breaks. Monthly care plans also include small changes and a report on how the site is performing.",
  },
];

export function Faq() {
  return (
    <div className="divide-y divide-white/12 border-y border-white/12">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 text-xl font-semibold tracking-tight sm:text-2xl [&::-webkit-details-marker]:hidden">
            {item.q}
            <span
              aria-hidden="true"
              className="relative grid size-10 shrink-0 place-items-center rounded-full bg-white/8 transition-colors group-open:bg-lime"
            >
              <span className="absolute h-0.5 w-3.5 rounded bg-white group-open:bg-ink" />
              <span className="absolute h-3.5 w-0.5 rounded bg-white transition-transform duration-300 group-open:scale-y-0" />
            </span>
          </summary>
          <p className="max-w-2xl pb-8 text-white/65">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
