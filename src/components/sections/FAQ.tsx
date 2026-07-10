import { MessageCircle } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { Accordion, type AccordionItemData } from '../ui/Accordion';
import { Button } from '../ui/Button';
import { faq } from '../../data/faq';
import { faqHeading, faqCtaText } from '../../data/content';
import { DEFAULT_MESSAGE, getWhatsAppLink } from '../../lib/whatsapp';

const items: AccordionItemData[] = faq.map((item) => ({
  title: item.question,
  content: <p>{item.answer}</p>,
}));

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-20 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading title={faqHeading.title} subtitle={faqHeading.subtitle} />

        <div className="mt-10">
          <Accordion items={items} mode="single" />
        </div>

        <div className="mt-8 flex justify-center">
          <Button href={getWhatsAppLink(DEFAULT_MESSAGE)} variant="secondary" size="md">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {faqCtaText}
          </Button>
        </div>
      </div>
    </section>
  );
}
