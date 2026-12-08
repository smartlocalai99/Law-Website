import Link from "next/link";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { practiceAreaSchemas } from "@/lib/schema";

const SEO_TITLE = "Contract Drafting Lawyer in Bangalore | Falcon Lex Legal";
const SEO_DESCRIPTION =
  "Looking for a contract drafting lawyer in Bangalore? Falcon Lex Legal assists with drafting, reviewing and revising commercial, business, employment, service and other agreements.";

const matters = [
  "Commercial and Business Agreements",
  "Service and Consultancy Agreements",
  "Employment Agreements",
  "Non-Disclosure and Confidentiality Agreements",
  "Lease and Rental Agreements",
  "Sale and Purchase Agreements",
  "Partnership and Business Agreements",
  "Legal Notices and Contractual Documentation",
];

const services = [
  {
    number: "01",
    title: "Contract Drafting",
    description:
      "Preparation of clear and commercially practical agreements, including commercial, vendor, supplier and service agreements, based on the transaction and the client's requirements rather than a one-size-fits-all template.",
  },
  {
    number: "02",
    title: "Contract Review",
    description:
      "Detailed review of an agreement before signing to identify legal risks, unclear provisions, one-sided terms, obligations and points that may need negotiation.",
  },
  {
    number: "03",
    title: "Contract Revision and Modification",
    description:
      "Revising existing agreements, preparing amendments or addenda, and documenting changes agreed between the parties so that the revised terms are clear and properly recorded.",
  },
  {
    number: "04",
    title: "Contractual Risk Assessment",
    description:
      "Assessing and structuring provisions on liability, indemnity, confidentiality, termination and dispute resolution to suit the transaction and the parties' interests.",
  },
  {
    number: "05",
    title: "Employment & Consultancy",
    description:
      "Drafting and review of employment, consultancy, independent contractor and confidentiality agreements covering roles, payment, confidentiality, intellectual property and exit terms.",
  },
  {
    number: "06",
    title: "Contractual Disputes & Remedies",
    description:
      "Advice on contractual notices, alleged breaches and the remedies available under an agreement, including drafting legal notices and replies before a dispute escalates.",
  },
];

const faqs = [
  {
    question: "What types of contracts and agreements can a lawyer draft?",
    answer:
      "A lawyer can draft most agreements used by individuals and businesses, such as commercial and vendor agreements, service and consultancy agreements, employment agreements, non-disclosure agreements, lease and rental agreements, sale and purchase agreements, partnership deeds and related contractual documents and notices. Each should be prepared for the specific transaction, as a single template is rarely suitable for every situation.",
  },
  {
    question: "Why should I have a contract reviewed before signing?",
    answer:
      "A legal review can identify unclear obligations, one-sided terms, potential liabilities, termination rights, dispute-resolution provisions and other risks before you are bound by them. It also gives you the opportunity to negotiate changes. Review reduces risk but cannot eliminate every possibility of a future dispute.",
  },
  {
    question: "Can an existing agreement be revised or modified?",
    answer:
      "Yes, generally with the agreement of the parties. Changes are usually recorded in a written amendment, addendum or supplementary agreement, following any procedure for amendments set out in the original contract. Depending on the instrument, the amendment may need to be stamped, and in some cases registered, in the same way as the original.",
  },
  {
    question: "What is the difference between contract drafting and contract review?",
    answer:
      "Contract drafting means preparing a new agreement from the parties' instructions, so that it records the commercial terms and addresses the relevant legal risks. Contract review means examining an agreement already prepared, often by the other party, to identify risks, unclear terms and points to negotiate, and suggesting changes.",
  },
  {
    question: "What should be included in a commercial agreement?",
    answer:
      "It depends on the transaction, but a commercial agreement usually identifies the parties and the scope of goods or services; sets out price, payment terms and timelines; and deals with performance standards, confidentiality, intellectual property where relevant, liability and indemnity, term and termination, and the governing law and dispute-resolution mechanism. The provisions should be tailored to the nature of the transaction and the interests of the parties.",
  },
  {
    question: "Why is an indemnity clause important in a contract?",
    answer:
      "An indemnity clause allocates responsibility for specified losses, for example losses arising from a party's breach, negligence or third-party claims. The Indian Contract Act, 1872 recognises contracts of indemnity in Sections 124 and 125, and contractual indemnities are often drafted more broadly. Its scope, any caps or exclusions, and how it interacts with limitation-of-liability provisions should be considered carefully for each transaction.",
  },
  {
    question: "What is an NDA and when should it be used?",
    answer:
      "A non-disclosure agreement (NDA) is a contract in which one or both parties agree to keep specified information confidential and to use it only for an agreed purpose. It is commonly used before sharing business plans, technical information or other sensitive information with a potential partner, investor, vendor or employee. An NDA helps define obligations and remedies, but it cannot guarantee that information will never be misused, so its scope, duration and exclusions should be drafted carefully.",
  },
  {
    question: "Can an agreement include an arbitration or mediation clause?",
    answer:
      "Yes. Under Section 7 of the Arbitration and Conciliation Act, 1996, an arbitration agreement must be in writing and may be a clause in the contract. Parties can also provide for negotiation or mediation before arbitration or court proceedings. Whether such a clause is suitable depends on the transaction, and the clause should be drafted carefully, covering matters such as the seat, the number of arbitrators and the appointment procedure. The Supreme Court has held that clauses allowing one party alone to appoint a sole arbitrator are not valid.",
  },
  {
    question: "What information and documents are required for contract drafting?",
    answer:
      "Generally, the names and details of the parties, the purpose of the agreement, the commercial terms, each party's responsibilities, payment terms, duration and termination requirements, any earlier drafts, term sheets or correspondence, and any specific concerns you want the agreement to address. For property-related agreements, the relevant property documents are also needed.",
  },
  {
    question: "Does Falcon Lex Legal provide contract drafting and review services in Bengaluru?",
    answer:
      "Yes. Falcon Lex Legal is based in Bengaluru and drafts, reviews and revises agreements for individuals, businesses and organisations. Documents can be discussed by appointment at our office, and e-consultation can also be arranged.",
  },
];

export default function ContractDrafting() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F1E8]">
      <Seo title={SEO_TITLE} description={SEO_DESCRIPTION} path="/practice-areas/contract-drafting" />
      <JsonLd data={practiceAreaSchemas({ name: "Contract Drafting & Review", path: "/practice-areas/contract-drafting", description: SEO_DESCRIPTION, faqs })} />
      {/* Hero */}
      <section className="relative min-h-[520px] overflow-hidden bg-[#0A0A0A]">
        <img
          src="/contract-drafting.jpg"
          alt="Lawyer and client reviewing a contract agreement at a desk with a gavel, representing contract drafting and review in Bengaluru"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/70 to-[#0A0A0A]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />

        <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-end px-6 pb-14 sm:px-10 lg:px-12 lg:pb-20 xl:px-16">
          <div className="max-w-3xl">
            <Link
              href="/#practice-areas"
              className="mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#AAB7BF] transition-colors duration-300 hover:text-[#C5A45D]"
            >
              ← All Practice Areas
            </Link>

            <p className="mb-3 text-[11px] uppercase tracking-[0.28em] text-[#C5A45D]">
              Practice Area
            </p>

            <h1 className="font-serif text-4xl leading-tight text-[#F5F1E8] sm:text-5xl lg:text-6xl">
              Contract Drafting and Review Lawyers in Bangalore
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#D0D6D9] sm:text-base">
              Drafting, review and revision of commercial, business,
              employment, service, property and other agreements with a focus
              on clarity, legal protection and practical requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="bg-white text-[#0A0A0A]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-20 xl:px-16">
          <div>
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#B08D3C]">
              Overview
            </p>

            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
              Legal Agreement Drafting and Review in Bengaluru
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-7 text-[#5F666B] sm:text-[15px]">
              <p>
                A well-drafted contract clearly defines the rights,
                responsibilities and obligations of the parties and can help
                reduce uncertainty in a business or personal transaction.
                Under the Indian Contract Act, 1872, many agreements are
                binding even if made orally, but a clear written agreement
                makes the terms easier to prove and enforce.
              </p>

              <p>
                You may need a contract drafting lawyer in Bangalore when
                starting a business relationship, engaging a vendor, employee
                or consultant, sharing confidential information, renting
                premises, or signing an agreement prepared by the other side.
                Falcon Lex Legal is a Bengaluru law firm assisting
                individuals, businesses and organisations with drafting,
                reviewing and revising agreements based on their specific
                legal and commercial requirements.
              </p>

              <p>
                Particular attention is given to important provisions such as
                payment obligations, timelines, confidentiality, liability,
                termination and dispute resolution. The practice of advocate{" "}
                <Link href="/advocates/kishan-shetty">Kishan Shetty S.R.</Link> includes contract drafting and legal opinions, and the practice of advocate{" "}
                <Link href="/advocates/yashwanth-ovarsu">Yashwanth Ovarsu</Link> includes contracts and legal advice. Where a
                contract dispute has already arisen, see our{" "}
                <Link href="/practice-areas/commercial-litigation">commercial litigation</Link> practice.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0A0A0A] p-7 sm:p-9 lg:p-8">
            <h2 className="mb-6 text-[11px] uppercase tracking-[0.25em] text-[#C5A45D]">
              Types of Contracts and Agreements We Handle
            </h2>

            <div className="space-y-4">
              {matters.map((matter) => (
                <div key={matter} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A45D]" />

                  <h3 className="text-sm leading-6 text-[#D0D6D9]">
                    {matter}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white text-[#0A0A0A]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-12 lg:py-20 xl:px-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#B08D3C]">
              Our Services
            </p>

            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
              Our Contract Drafting and Review Services
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5F666B] sm:text-[15px]">
              Whether you need an agreement drafting lawyer in Bangalore for a
              new arrangement or a contract review before signing, we provide
              practical assistance for drafting, reviewing and strengthening
              contractual arrangements.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="rounded-xl border border-[#D9D9D6] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A45D]"
              >
                <p className="text-sm font-medium tracking-[0.12em] text-[#B08D3C]">
                  {service.number}
                </p>

                <h3 className="mt-5 font-serif text-xl text-[#0A0A0A]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#62686C]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Terms — WHITE (reuses this page's existing section classes) */}
      <section className="bg-white text-[#0A0A0A]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[0.75fr_1.25fr] lg:px-12 lg:py-20 xl:px-16">
          <div>
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#B08D3C]">
              Key Provisions
            </p>

            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
              Important Contract Terms and Legal Protections
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-7 text-[#5F666B] sm:text-[15px]">
            <p>
              Payment and performance: price, payment schedule, delivery or
              service timelines and the consequences of delay should be clear.
              A sum agreed as compensation for breach is generally limited by
              Section 74 of the Indian Contract Act to reasonable compensation,
              not exceeding the amount stated.
            </p>

            <p>
              Confidentiality, liability and indemnity: these clauses decide
              who bears which risks. They should be drafted for the specific
              transaction, as standard clauses do not protect against every
              risk. In employment agreements, restrictions on working for
              others after the employment ends are generally not enforceable
              because of Section 27 of the Indian Contract Act.
            </p>

            <p>
              Termination and dispute resolution: the agreement should state
              how and when it can be ended, and whether disputes go to courts
              chosen from those that have jurisdiction, or to{" "}
              <Link href="/practice-areas/arbitration-mediation">arbitration or mediation</Link>.
              Not every agreement needs an arbitration clause.
            </p>

            <p>
              Stamping, registration and signatures: stamp duty in Karnataka
              depends on the type of instrument under the Karnataka Stamp Act,
              1957. An insufficiently stamped document is not void, but it may
              not be admissible in evidence until the duty and penalty are
              paid. Most commercial contracts do not require registration or
              notarisation, but some instruments do; for example, under the
              Registration Act, 1908, leases of immovable property from year
              to year, for a term exceeding one year or reserving a yearly rent
              must be registered. Electronic signatures are recognised
              under the Information Technology Act, 2000, except for certain
              documents such as wills, powers of attorney and contracts for the
              sale of immovable property. For property transactions, see our{" "}
              <Link href="/practice-areas/real-estate-property-law">real estate and property law</Link> practice.
            </p>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-[#0A0A0A]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:py-16 xl:px-16">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A45D]">
              Contract Law Approach
            </p>

            <h2 className="mt-4 max-w-lg font-serif text-3xl leading-tight text-[#F5F1E8] sm:text-4xl">
              Our Approach to Contract Drafting
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-7 text-[#AAB7BF] sm:text-[15px]">
            <p>
              Contracts should clearly reflect the parties&apos; intentions
              while addressing important legal and commercial considerations.
              Our approach begins with understanding the purpose of the
              agreement, the parties involved and the specific requirements of
              the transaction or relationship.
            </p>

            <p>
              We review relevant documents and contractual terms carefully,
              identify areas requiring clarification or protection and provide
              practical legal guidance. Where appropriate, agreements are
              structured to address liability, confidentiality, termination,
              dispute resolution and other important contractual issues, and
              drafts are revised until the terms reflect what the parties have
              agreed.
            </p>

            <p>
              A carefully drafted agreement reduces uncertainty but cannot
              prevent every dispute. For broader preventive advice, see our{" "}
              <Link href="/practice-areas/legal-advisory">legal advisory</Link>{" "}
              practice, and where a dispute reaches court, our{" "}
              <Link href="/practice-areas/civil-litigation">civil litigation</Link>{" "}
              practice. <Link href="/#contact">Contact Falcon Lex Legal</Link> to
              discuss your agreement with a contract lawyer in Bangalore.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white text-[#0A0A0A]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[0.75fr_1.25fr] lg:px-12 lg:py-20 xl:px-16">
          <div>
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-[#B08D3C]">
              FAQs
            </p>

            <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
              Frequently Asked Questions on Contract Drafting
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#62686C]">
              Answers to common questions about contract drafting, review and
              contractual legal assistance.
            </p>
          </div>

          <div className="divide-y divide-[#D9D9D6] border-y border-[#D9D9D6]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left">
                  <span className="font-serif text-lg text-[#0A0A0A]">
                    {faq.question}
                  </span>

                  <span className="relative flex h-6 w-6 shrink-0 items-center justify-center text-[#B08D3C]">
                    <span className="absolute h-px w-3 bg-current" />
                    <span className="absolute h-3 w-px bg-current transition-transform duration-300 group-open:rotate-90" />
                  </span>
                </summary>

                <p className="mt-4 pr-10 text-sm leading-7 text-[#62686C]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-[#C5A45D]/15 bg-white text-[#0A0A0A]">
        <div className="mx-auto max-w-5xl px-6 py-14 text-center sm:px-10 lg:py-16">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#B08D3C]">
            Legal Consultation
          </p>

          <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
            Discuss Your Contract Requirements
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#62686C]">
            Speak with our team about drafting, reviewing or revising your
            agreement. Consult with us by appointment or meet us at our
            office.
          </p>

          <Link
            href="/#contact"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-[#C5A45D] px-7 py-3 text-[12px] uppercase tracking-[0.18em] text-[#0A0A0A] transition-colors duration-300 hover:bg-[#0A0A0A] hover:text-[#F5F1E8]"
          >
            Book a Consultation
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
