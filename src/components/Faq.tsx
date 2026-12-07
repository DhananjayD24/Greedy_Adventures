import { faqs } from "@/lib/data";

export function Faq() {
  return (
    <section className="wrap block" id="faq" aria-labelledby="faqTitle">
      <div className="block-head">
        <div>
          <p className="label">FAQ</p>
          <h2 className="h2" id="faqTitle">
            Questions first-timers ask
          </h2>
        </div>
      </div>
      <div className="faqs" style={{ maxWidth: 820 }}>
        {faqs.map((faq) => (
          <details key={faq.q}>
            <summary>{faq.q}</summary>
            <p>{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
