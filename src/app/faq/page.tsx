import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "What’s the difference between the Free and Professional plans?",
    answer: "The Free plan allows you to invite testers from our community, but you must manually manage the process. The Professional plan automates tester invitations, tracks their activity, and provides a dashboard to monitor your progress towards meeting the 14-day requirement."
  },
  {
    question: "How long does the testing period need to be?",
    answer: "Google requires your app to be in a closed test with at least 20 testers for 14 continuous days. Our platform helps you meet this specific requirement."
  },
  {
    question: "Are the testers real people?",
    answer: "Yes, all testers in our community are real Android users with active Google accounts. We verify each tester to ensure quality and compliance."
  },
  {
    question: "Can I use my own testers?",
    answer: "Absolutely. You can invite your own testers to join your closed test alongside our community testers. Our platform can help you manage them all in one place."
  },
  {
    question: "What happens after the 14 days?",
    answer: "Once you have successfully completed the 14-day testing period with 20+ testers, you will be eligible to apply for production access for your app in the Google Play Console."
  }
];

export default function FaqPage() {
  return (
    <div className="py-24 sm:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Frequently Asked Questions</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Find answers to common questions about our service.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-medium text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
