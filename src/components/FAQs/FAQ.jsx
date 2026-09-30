import FaqCard from "./FaqCard";
import faqData from "./data/faqData";

function FAQ() {
  return (
    <section id="faq" className="py-24 border-b border-neutral-800 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left space-y-2 mb-16">
          <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
            [ 06 ] FAQ
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div
          className="divide-y divide-neutral-800 border-y border-neutral-800"
          id="faq-accordion"
        >
          {faqData.map((faq) => (
            <FaqCard key={faq.id} faq={faq}></FaqCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
