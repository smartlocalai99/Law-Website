import Link from "next/link";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { practiceAreaSchemas } from "@/lib/schema";

const SEO_TITLE = "Commercial Litigation Lawyer in Bangalore | Falcon Lex Legal";
const SEO_DESCRIPTION =
  "Commercial litigation lawyer in Bangalore for business disputes, contract breaches, partnership and shareholder disputes, payment claims and commercial court proceedings.";

export default function CommercialLitigation() {
  const matters = [
    "Commercial Contract Disputes",
    "Business and Partnership Disputes",
    "Shareholder and Corporate Disputes",
    "Breach of Commercial Agreements",
    "Payment and Recovery Disputes",
    "Business-Related Injunction Matters",
    "Supplier and Service-Provider Disputes",
    "Commercial Appeals and Related Proceedings",
  ];

  const services = [
    {
      number: "01",
      title: "Case Assessment",
      text: "Review of the commercial relationship, agreements, invoices and correspondence to identify the legal issues, limitation, the appropriate forum and the remedies available.",
    },
    {
      number: "02",
      title: "Legal Research & Strategy",
      text: "Analysis of the contract terms and the applicable law, including the Indian Contract Act, 1872 and the Commercial Courts Act, 2015, to develop a strategy suited to the dispute.",
    },
    {
      number: "03",
      title: "Drafting & Documentation",
      text: "Drafting of legal notices and replies, plaints, written statements, applications, affidavits and other pleadings in commercial disputes.",
    },
    {
      number: "04",
      title: "Court Representation",
      text: "Representation before the Commercial Courts, civil courts and other appropriate forums in Bengaluru, through hearings, evidence and arguments.",
    },
    {
      number: "05",
      title: "Interim & Protective Relief",
      text: "Applications for temporary injunctions, protective orders and other interim relief to safeguard business interests while a dispute is pending.",
    },
    {
      number: "06",
      title: "Appeals & Further Proceedings",
      text: "Appeals from decrees and orders in commercial disputes, including under Section 13 of the Commercial Courts Act, 2015, and other further proceedings.",
    },
  ];

  const faqs = [
    {
      question: "What does a commercial litigation lawyer do?",
      answer:
        "A commercial litigation lawyer advises and represents businesses in disputes arising from commercial dealings, such as breach of contract, unpaid invoices, partnership and shareholder disagreements, and disputes with suppliers or service providers. The work includes assessing the documents and legal position, sending or replying to legal notices, exploring settlement, filing or defending suits, seeking interim relief and handling appeals.",
    },
    {
      question: "When should a business consult a commercial dispute lawyer?",
      answer:
        "Ideally as soon as a dispute begins to affect payments, performance or the business relationship, for example when a counterparty stops paying, refuses to perform or terminates a contract, or when your business receives a legal notice. It is also advisable to take advice before sending a formal communication that may affect your legal position. Early advice helps preserve evidence, track limitation periods and keep settlement options open.",
    },
    {
      question: "Can I take legal action for breach of a commercial agreement?",
      answer:
        "Possibly, depending on the terms of the agreement, the nature of the breach, the loss suffered and the available evidence. Under Sections 73 and 74 of the Indian Contract Act, 1872, a party who suffers loss because of a breach may claim compensation, subject to the contract terms and proof of loss, and in some cases specific performance or an injunction may be sought under the Specific Relief Act, 1963. If the agreement contains an arbitration clause, the dispute may need to be referred to arbitration.",
    },
    {
      question: "What can I do if another business fails to pay my invoices?",
      answer:
        "Gather the contract or purchase orders, invoices, delivery or completion records and any correspondence acknowledging the dues, and send a legal notice demanding payment. If the amount remains unpaid, the options may include a suit for recovery before the appropriate court, a summary suit under Order XXXVII of the Code of Civil Procedure for a liquidated amount payable under a written contract, or arbitration if the contract provides for it. Where the supplier is a registered micro or small enterprise, a reference to the Micro and Small Enterprises Facilitation Council under the MSMED Act, 2006 may also be available. Limitation periods apply.",
    },
    {
      question: "How are partnership disputes legally resolved?",
      answer:
        "Many partnership disputes are resolved by negotiation or under the dispute-resolution clause in the partnership deed, which often provides for arbitration. Otherwise, a partner may seek remedies under the Indian Partnership Act, 1932, such as dissolution of the firm by the court and rendition of accounts. Registration of the firm matters: under Section 69, an unregistered firm and its partners face restrictions on suing to enforce contractual rights, although a suit for dissolution or for accounts of a dissolved firm is not barred.",
    },
    {
      question: "What should I do if I receive a commercial legal notice?",
      answer:
        "Do not ignore it, and avoid replying hastily or admitting liability. Note any deadline mentioned in the notice, collect the contract, invoices and correspondence, and have the notice reviewed by an advocate. A considered reply can set out your position, dispute incorrect claims and preserve your rights, and the notice may also indicate whether mediation or arbitration is being proposed.",
    },
    {
      question: "Can a commercial dispute be resolved without going to court?",
      answer:
        "Yes. Commercial disputes are often resolved through negotiation, mediation or arbitration. Under Section 12A of the Commercial Courts Act, 2015, a commercial suit that does not contemplate urgent interim relief cannot be filed until the plaintiff has first attempted pre-institution mediation, and the Supreme Court in Patil Automation Pvt. Ltd. v. Rakheja Engineers Pvt. Ltd. (2022) held this requirement to be mandatory. A settlement reached in such mediation has the same status and effect as an arbitral award. Where the contract contains an arbitration clause, the dispute may be referred to arbitration.",
    },
    {
      question: "What is the role of a Commercial Court in business disputes?",
      answer:
        "Commercial Courts are designated under the Commercial Courts Act, 2015 to decide commercial disputes of the specified value, such as disputes over ordinary transactions of traders, sale of goods and provision of services, distribution and franchising agreements, partnership and shareholders' agreements, and construction contracts. They follow the Code of Civil Procedure as amended for commercial disputes, which includes case management hearings, summary judgment and strict time limits for filing written statements. Appeals lie under Section 13 of the Act. Whether a dispute falls before a Commercial Court depends on its nature and value.",
    },
    {
      question: "What documents are required for a commercial litigation consultation?",
      answer:
        "Useful documents include the contract, purchase orders or work orders and any amendments; invoices, delivery records and payment records; ledgers or account statements; emails, letters and messages exchanged with the other party; legal notices and replies; and, for partnership or company disputes, the partnership deed, shareholders' agreement or relevant company records. A short chronology of events is also helpful.",
    },
    {
      question: "Does Falcon Lex Legal assist with commercial disputes in Bengaluru and across Karnataka?",
      answer:
        "Yes. Falcon Lex Legal is based in Bengaluru and assists businesses with commercial disputes before the Commercial Courts, civil courts, the High Court of Karnataka and other appropriate forums across Karnataka. The suitable forum depends on the nature and value of the dispute. Consultations are available by appointment at our office, and e-consultation can also be arranged.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F1E8]">
      <Seo title={SEO_TITLE} description={SEO_DESCRIPTION} path="/practice-areas/commercial-litigation" />
      <JsonLd data={practiceAreaSchemas({ name: "Commercial Litigation", path: "/practice-areas/commercial-litigation", description: SEO_DESCRIPTION, faqs })} />
      {/* HERO */}
      <section className="relative min-h-[520px] overflow-hidden bg-[#0A0A0A]">
        <img
          src="/commercial-litigation.jpg"
          alt="Two people signing a commercial agreement at a desk with a gavel and scales of justice, representing commercial litigation in Bengaluru"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/75 to-[#0A0A0A]/30" />

        <div className="relative z-10 mx-auto flex min-h-[520px] max-w-7xl items-center px-6 py-20 sm:px-10 lg:px-12">
          <div className="max-w-3xl">
            <Link
              href="/#practice-areas"
              className="mb-8 inline-flex items-center text-xs font-medium uppercase tracking-[2px] text-[#C5A45D] transition hover:text-[#F5F1E8]"
            >
              ← All Practice Areas
            </Link>

            <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Legal Services
            </p>

            <h1 className="mt-4 font-serif text-5xl leading-tight text-[#F5F1E8] sm:text-6xl lg:text-7xl">
              Commercial Litigation Lawyers in Bangalore
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#D0D6D9] sm:text-lg">
              Legal representation in business disputes, commercial contract
              disputes, partnership and shareholder matters, payment claims and
              commercial court proceedings.
            </p>
          </div>
        </div>
      </section>

      {/* OVERVIEW + MATTERS */}
      <section className="bg-white py-20 sm:py-12">
        <div className="mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
            {/* Overview */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Overview
              </p>

              <h2 className="mt-4 font-serif text-4xl leading-tight text-[#0A0A0A] sm:text-5xl">
                Commercial and Business Dispute Lawyers in Bengaluru
              </h2>

              <div className="mt-7 h-px w-16 bg-[#C5A45D]" />

              <div className="mt-8">
                <p className="text-[15px] leading-8 text-[#444444]">
                  Commercial litigation covers disputes arising from business
                  relationships, including commercial contracts, partnerships,
                  shareholder arrangements, supply and service agreements and
                  unpaid dues. Commercial disputes of the specified value are
                  heard by Commercial Courts under the Commercial Courts Act,
                  2015, which has its own procedure and time limits.
                </p>

                <p className="mt-6 text-[15px] leading-8 text-[#444444]">
                  You may need a commercial litigation lawyer in Bangalore when a
                  customer or counterparty stops paying, a supplier or service
                  provider fails to perform, a partner or co-shareholder
                  breaches agreed terms, or your business receives a legal
                  notice or summons. Falcon Lex Legal is a Bengaluru law firm
                  assisting businesses, companies, entrepreneurs and
                  partnerships in assessing commercial disputes and pursuing
                  appropriate legal remedies while keeping their commercial
                  interests in focus.
                </p>

                <p className="mt-6 text-[15px] leading-8 text-[#444444]">
                  Each matter is assessed based on the relevant agreements,
                  transaction records, correspondence, financial documents and
                  circumstances of the dispute. Advocates <Link href="/advocates/kishan-shetty">Kishan Shetty S.R.</Link> and <Link href="/advocates/yashwanth-ovarsu">Yashwanth Ovarsu</Link> both
                  include commercial litigation in their practice, and
                  agreements can also be reviewed before a dispute arises
                  through our <Link href="/practice-areas/contract-drafting">contract drafting and review</Link> service.
                </p>
              </div>
            </div>

            {/* Matters */}
            <div className="rounded-2xl bg-[#0A0A0A] p-8 sm:p-10 lg:p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Practice Focus
              </p>

              <h2 className="mt-1 font-serif text-3xl leading-tight text-white sm:text-4xl">
                Commercial Litigation Matters We Handle
              </h2>

              <div className="mt-7 h-px w-16 bg-[#C5A45D]" />

              <div className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {matters.map((matter) => (
                  <div key={matter} className="group flex items-start gap-3">
                    <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A45D]" />

                    <h3 className="text-[14px] leading-6 text-white/80 transition-colors duration-200 group-hover:text-[#C5A45D]">
                      {matter}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="bg-white py-20 sm:py-10">
        <div className="mx-auto px-6 sm:px-10 lg:px-12">
          <div className="mx-auto text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Our Services
            </p>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
              Our Commercial Litigation Services
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#666666]">
              Whether you need a commercial dispute lawyer in Bangalore to
              recover unpaid dues, a business dispute lawyer for a partnership
              or shareholder disagreement, or representation before the
              Commercial Courts, we assist at each stage of the dispute.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="group border border-[#D8D4CB] px-5 py-5 transition-all duration-300 hover:border-[#C5A45D]"
              >
                <div className="grid grid-cols-[45px_1fr] gap-4">
                  <div>
                    <span className="text-[10px] font-semibold tracking-[2px] text-[#C5A45D]">
                      {service.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl leading-tight text-[#0A0A0A] transition-colors duration-300 group-hover:text-[#C5A45D]">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-[13px] leading-6 text-[#666666]">
                      {service.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LITIGATION APPROACH */}
      <section className="bg-[#0A0A0A] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Litigation Approach
              </p>

              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#F5F1E8] sm:text-4xl">
                Our Approach to Commercial Dispute Resolution
              </h2>
            </div>

            <div className="space-y-4 text-sm leading-7 text-[#AAB7BF]">
              <p>
                Commercial disputes can involve contracts, financial records,
                business relationships and significant commercial interests.
                Our approach focuses on understanding the client&apos;s
                commercial objectives and generally involves the following
                stages.
              </p>

              <p>
                1. Assessment: reviewing the agreements, transaction records
                and correspondence, and identifying the legal issues,
                limitation, the appropriate forum and whether the contract
                contains an arbitration clause.
              </p>

              <p>
                2. Notice and settlement: sending or replying to legal notices
                and exploring settlement, including pre-institution mediation
                under Section 12A of the Commercial Courts Act, 2015 where it
                applies, or{" "}
                <Link href="/practice-areas/arbitration-mediation">mediation and arbitration</Link>{" "}
                where appropriate.
              </p>

              <p>
                3. Litigation: drafting pleadings, seeking interim relief where
                urgent protection is needed, and representing the client
                through hearings, evidence and arguments.
              </p>

              <p>
                4. Appeals: advising on the judgment and pursuing or defending
                appeals and related proceedings, while keeping the client
                informed throughout the process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY SEEK ASSISTANCE — WHITE (reuses existing section classes) */}
      <section className="bg-white py-20 sm:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Commercial Courts
              </p>

              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
                Why Seek Legal Assistance for Commercial Disputes?
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-8 text-[#444444]">
              <p>
                Commercial disputes follow specific procedural rules. Before
                the Commercial Courts, pleadings must be verified by a
                statement of truth, the written statement must be filed within
                strict time limits, and the court may decide a claim by
                summary judgment where the defence has no real prospect of
                success.
              </p>

              <p>
                Pre-institution mediation is required before filing a
                commercial suit unless urgent interim relief is contemplated,
                and the choice between a commercial suit, a summary suit and
                arbitration depends on the contract and the claim. Early advice
                helps preserve evidence, avoid missing limitation periods and
                choose the right route.
              </p>

              <p>
                Some disputes are better addressed under other practice areas:
                loan recovery by banks and SARFAESI matters are handled by our{" "}
                <Link href="/practice-areas/banking-sarfaesi">banking and SARFAESI</Link>{" "}
                practice, general civil suits by our{" "}
                <Link href="/practice-areas/civil-litigation">civil litigation</Link>{" "}
                practice, and preventive legal advice by our{" "}
                <Link href="/practice-areas/legal-advisory">legal advisory</Link>{" "}
                practice.
              </p>

              <p>
                We give a realistic assessment of the merits, costs and risks
                of each matter, and no outcome can be guaranteed.{" "}
                <Link href="/#contact">Contact Falcon Lex Legal</Link> to
                discuss your matter with a commercial litigation advocate in
                Bangalore.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 sm:py-17">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                FAQs
              </p>

              <h2 className="mt-4 font-serif text-4xl leading-tight text-[#0A0A0A] sm:text-5xl">
                Frequently Asked Questions
                <br />
                on Commercial Litigation
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-[#666666]">
                Answers to common questions regarding commercial disputes,
                business agreements, legal notices and representation.
              </p>
            </div>

            <div className="divide-y divide-[#D8D4CB] border-y border-[#D8D4CB]">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-lg text-[#0A0A0A]">
                    {faq.question}

                    <span className="shrink-0 text-xl font-light text-[#C5A45D] transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>

                  <p className="mt-4 max-w-3xl text-sm leading-7 text-[#666666]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
          <div className="flex flex-col gap-5 border-t border-[#D8D4CB] pt-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Legal Consultation
              </p>

              <h2 className="mt-2 font-serif text-2xl text-[#0A0A0A] sm:text-3xl">
                Discuss Your Commercial Matter
              </h2>

              <p className="mt-2 text-sm text-[#666666]">
                Consult with us by appointment or meet us at our office.
              </p>
            </div>

            <Link
              href="/#contact"
              className="inline-flex shrink-0 items-center justify-center border border-[#C5A45D] bg-[#C5A45D] px-7 py-3 text-[11px] font-semibold uppercase tracking-[2px] text-[#0A0A0A] transition hover:bg-transparent hover:text-[#C5A45D]"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
