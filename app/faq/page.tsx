import type { Metadata } from 'next';
import { burn, Flame, RisingFlame } from '@/components/Flame';
import StartSection from '@/components/StartSection';
import { kindlingColors, pilotColors } from '@/lib/work';

export const metadata: Metadata = {
  title: 'FAQ | Kindling Digital',
  description:
    "Answers about Kindling Digital's estimates, ownership, updates, integrations and Pilot Light.",
};

type Group = { id: string; title: string; items: { question: string; answer: string }[] };

const groups: Group[] = [
  {
    id: 'how-it-works',
    title: 'How it works',
    items: [
      {
        question: 'Do you only build websites?',
        answer:
          "No — a website is just where most people start. We also build online ordering and payments, booking systems, custom software, automations, and integrations, and we handle the everyday tech side once you're up and running. Tell us what's not working and we'll figure out the fix.",
      },
      {
        question: 'How much does it cost?',
        answer:
          "Every project is different, so each one gets its own estimate. Tell us what you need and we'll work out the scope and the cost with you before any work starts.",
      },
      {
        question: 'How do payments and terms work?',
        answer:
          "They're spelled out in your estimate, so you know what's due and when before you say yes.",
      },
    ],
  },
  {
    id: 'ownership',
    title: 'Ownership',
    items: [
      {
        question: 'Do I own my website?',
        answer: "Yes. Once it's paid for, it's yours.",
      },
      {
        question: 'Do I own my logo and branding?',
        answer:
          "Yes. Once your branding is defined, the logo, colors and fonts are yours to keep, even if we stop working together.",
      },
      {
        question: 'Do I keep my domain?',
        answer:
          "Yes. If we stop working together, it's yours as long as you cover the renewal fees from there on.",
      },
    ],
  },
  {
    id: 'building',
    title: 'Building your site',
    items: [
      {
        question: "How long until my site's live?",
        answer:
          "You'll get the first draft within a few days. After that, we will address any feedback you have and make the needed changes. Your site will go live very shortly after.",
      },
      {
        question: 'What if I already have a logo or branding?',
        answer:
          "Happy to use it, however we'd at least like to take a look, since branding is worth refreshing every so often and it's already part of the project — a good chance to update it. But if you love what you've got, we'll build with it.",
      },
      {
        question: 'What if I only need a couple pages?',
        answer:
          "That's fine. Your estimate is based on what you need.",
      },
    ],
  },
  {
    id: 'once-youre-up',
    title: "Once you're up",
    items: [
      {
        question: 'What counts as an update?',
        answer:
          "Text and photo updates on your site — swapping wording, switching out images, that kind of thing. Anything new, like a new feature, gets its own estimate.",
      },
      {
        question: 'Can you connect my site to the other services I use?',
        answer:
          "Yes. We can connect your website to the services you already use, like your payment system, bookkeeping or email newsletter. If you have Pilot Light, we can connect your existing tools to it too, so you can keep using them.",
      },
      {
        question: 'Can you help with computer or tech problems too?',
        answer:
          "Yes. If you're in our area we'll come out in person; if you're farther off or just prefer it, we can hop on a call and help remotely.",
      },
      {
        question: "What if I'm not sure what I need?",
        answer:
          "That's part of the process — you don't need to arrive with a technical spec. Tell us what you're trying to do and we'll be straight with you about what makes sense, then put together an estimate.",
      },
    ],
  },
  {
    id: 'pilot-light',
    title: 'Pilot Light',
    items: [
      {
        question: 'What is Pilot Light?',
        answer:
          "It connects your website, orders, bookings, customers and payments, so when one thing changes, the rest keeps up. And just like your website, it's built specifically around your business. You run it from your dashboard or iPhone, or ask Lena, your AI assistant, and approve what she prepares.",
      },
      {
        question: 'Will Lena change things without asking me?',
        answer:
          "No. Every change shows up as a card with exactly what will change, and nothing happens until you tap Allow. Pilot Light also checks each change before it runs and verifies it afterward.",
      },
      {
        question: 'What are add-ons?',
        answer:
          "Each one takes care of a part of your business, like online orders, bookings, invoicing, quote requests, customer email or reviews. They work together too: finish a job, and it goes on that customer's invoice. The ones you choose are part of your estimate.",
      },
      {
        question: 'Is there a limit on how much I can use Lena?',
        answer:
          "Lena comes with a generous monthly allowance that covers normal use. If your business needs more, there are higher levels, and we'll let you know well before you get close.",
      },
      {
        question: 'Does it work on my phone?',
        answer:
          "Yes, on an iPhone. The app notifies you about new orders, customers who are waiting, and reviews. Android isn't supported right now, but it could be in the future.",
      },
    ],
  },
];

/** One set of questions. Opening a question lights its flame. */
const Questions = ({ group }: { group: Group }) => (
  <section id={group.id} className="wrap faq-group">
    <h2>{group.title}</h2>
    <div>
      {group.items.map((item) => (
        <details key={item.question} name="faq">
          <summary>
            <Flame />
            {item.question}
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  </section>
);

export default function FAQ() {
  const pilot = groups.find((g) => g.id === 'pilot-light')!;
  return (
    <main id="main-content" tabIndex={-1} className="page">
      <section className="serve-hero faq-hero" style={burn(kindlingColors)}>
        <div className="wrap serve-hero-top">
          <h1 className="display">Frequently asked questions</h1>
        </div>
        <div className="serve-names">
          <div className="wrap serve-names-grid">
            <div className="serve-built">
              <RisingFlame />
            </div>
            <nav aria-label="Questions">
              <ul>
                {groups.map((g) => (
                  <li key={g.id}>
                    <a href={`#${g.id}`}>{g.title}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      <div className="faq" style={burn(kindlingColors)}>
        {groups.filter((g) => g !== pilot).map((g) => (
          <Questions key={g.id} group={g} />
        ))}
      </div>
      <div className="faq faq-pilot" style={burn(pilotColors)}>
        <Questions group={pilot} />
      </div>

      <StartSection title="Didn&apos;t see your question?" button="Get in touch">
        Just reach out. We&apos;re happy to answer anything else you&apos;re wondering about.
      </StartSection>
    </main>
  );
}
