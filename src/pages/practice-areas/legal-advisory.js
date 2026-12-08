import Link from "next/link";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { practiceAreaSchemas } from "@/lib/schema";

const SEO_TITLE = "Legal Advisor in Bangalore | Legal Consultation – Falcon Lex Legal";
const SEO_DESCRIPTION =
  "Looking for a legal advisor in Bangalore? Falcon Lex Legal provides legal consultations, document review, business legal advice and preventive legal guidance in Bengaluru.";

const matters = [
  "General Legal Consultation",
  "Business and Commercial Legal Advice",
  "Property and Transaction-Related Advice",
  "Contract and Agreement Review",
  "Legal Notices and Responses",
  "Regulatory and Compliance Guidance",
  "Legal Risk Assessment and Preventive Advice",
  "Pre-Litigation Legal Strategy",
];

const services = [
  {
    number: "01",
    title: "Legal Consultation",
    text: "Practical legal guidance based on the facts, documents and circumstances of your matter, explaining your legal position, the options available and possible next steps.",
  },
  {
    number: "02",
    title: "Legal Document Review",
    text: "Review and legal assessment of contracts, agreements, notices and other important documents, identifying unclear obligations, potential liabilities and points needing attention.",
  },
  {
    number: "03",
    title: "Business Legal Advisory",
    text: "Legal advice on business arrangements, commercial documents, contractual obligations and transaction-related concerns, and the legal options available to the business.",
  },
  {
    number: "04",
    title: "Risk Assessment and Prevention",
    text: "Identification of potential legal risks and preventive guidance to help clients clarify obligations and address issues before important decisions are made or disputes arise.",
  },
];

const faqs = [
  {
    question: "How do I find a legal advisor in Bangalore?",
    answer:
      "Look for an advocate enrolled with the Karnataka State Bar Council who listens to the full facts, reviews the relevant documents, explains your legal position and options in clear terms, and is open about fees and next steps. If your matter falls within a specialised area, such as a property purchase, a criminal case or a family dispute, it helps to consult advocates who handle that area. Falcon Lex Legal is a Bengaluru law firm providing legal consultations, and you can contact the firm by phone, WhatsApp or email to schedule an appointment.",
  },
  {
    question: "What services does a legal advisor provide?",
    answer:
      "A legal advisor helps clients understand their legal position and options based on the facts, documents and applicable law. This can include consultations on a legal concern, review of agreements, notices and other documents, advice on business arrangements and transactions, guidance on relevant legal requirements, and advice before a dispute or court case, including whether negotiation or settlement may be suitable. Where a matter needs specialised representation, the advisor can explain the next steps.",
  },
  {
    question: "When should I consult an advocate for legal advice?",
    answer:
      "It is generally best to seek advice early: before signing an agreement or entering into a significant transaction, on receiving a legal notice, summons or other legal communication, when a dispute begins to develop, or before taking a step that may have legal consequences. Some legal remedies are subject to time limits, so delay can affect the options available.",
  },
  {
    question: "Can I consult a lawyer before signing an agreement?",
    answer:
      "Yes. Reviewing an agreement before signing can help identify unclear obligations, potential liabilities, payment and termination terms and dispute-resolution provisions, and gives you an opportunity to negotiate changes before you are bound by them.",
  },
  {
    question: "Can Falcon Lex Legal review legal documents and contracts?",
    answer:
      "Yes. Falcon Lex Legal reviews legal documents such as contracts and agreements, legal notices, correspondence and transaction documents, explains important provisions and potential concerns, and suggests appropriate changes or next steps where required. Property title documents are reviewed as part of the firm's property due diligence work.",
  },
  {
    question: "Can a legal consultation help me understand a legal notice?",
    answer:
      "Yes. A consultation can help you understand what the notice alleges or demands, check it against the relevant documents and records, and consider whether and how to respond. A notice should not be ignored and any deadline mentioned in it should be noted, but the appropriate response depends on the facts and no particular outcome can be assured.",
  },
  {
    question: "Do businesses need legal advisory services?",
    answer:
      "Many businesses seek legal advice when entering into contracts with customers, vendors or partners, setting up business arrangements, dealing with notices or payment issues, or assessing the legal risks of a transaction. Advice at these stages can help clarify obligations and identify risks early, although it cannot rule out every dispute.",
  },
  {
    question: "Can legal advice help prevent disputes?",
    answer:
      "Early legal advice can help identify potential risks, clarify contractual obligations and address issues before they develop into formal disputes or litigation. It cannot guarantee that a dispute will never arise, but it can help you make informed decisions.",
  },
  {
    question: "What documents should I bring for a legal consultation?",
    answer:
      "Bring what is relevant to your concern, such as a short summary of the issue, key dates and events, contracts or agreements, legal notices and any replies, correspondence and messages, transaction or payment records, and earlier legal documents or court orders if there are any. You do not need every document for a first consultation; the advocate can tell you what else may be useful.",
  },
  {
    question: "Is online legal consultation available in Bengaluru?",
    answer:
      "Yes. E-consultation is available by prior appointment, in addition to consultations at our office in Bengaluru. The format and a suitable time can be discussed when scheduling the appointment.",
  },
  {
    question: "Can I seek legal advice before starting a court case?",
    answer:
      "Yes, and it is usually advisable. Advice before proceedings can help assess the claim and the available evidence, identify the appropriate forum and any time limits, and consider whether a legal notice, negotiation, mediation or arbitration may be appropriate before going to court.",
  },
  {
    question: "Does Falcon Lex Legal provide legal consultations in Bengaluru?",
    answer:
      "Yes. Falcon Lex Legal is based in Bengaluru and provides legal consultations and document review for individuals, businesses and organisations. Our office is at Plazzo Retail Mall, Commercial Street, Bengaluru 560001. Consultations are by appointment, at our office or by e-consultation.",
  },
];

export default function LegalAdvisory() {
  return (
    <main className="min-h-screen bg-white text-[#0A0A0A]">
      <Seo title={SEO_TITLE} description={SEO_DESCRIPTION} path="/practice-areas/legal-advisory" />
      <JsonLd data={practiceAreaSchemas({ name: "Legal Advisory", path: "/practice-areas/legal-advisory", description: SEO_DESCRIPTION, faqs })} />

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[500px] overflow-hidden bg-[#0A0A0A]">

        <img
          src="/legal-advisory.jpg"
          alt="Lawyer advising a client across a desk with a contract, gavel and scales of justice, representing legal consultation in Bengaluru"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/75 to-[#0A0A0A]/30" />

        <div className="relative z-10 mx-auto flex min-h-[500px]  items-center px-6 py-16 sm:px-10 lg:px-12">

          <div className="max-auto">

            <Link
              href="/#practice-areas"
              className="mb-7 inline-flex items-center text-[10px] font-medium uppercase tracking-[2px] text-[#C5A45D] transition hover:text-[#F5F1E8]"
            >
              ← All Practice Areas
            </Link>

            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Legal Services
            </p>

            <h1 className="mt-3 font-serif text-4xl leading-tight text-[#F5F1E8] sm:text-5xl lg:text-6xl">
              Legal Advisory and Consultation Services in Bangalore
            </h1>

            <p className="mt-5  text-sm leading-7 text-[#D0D6D9] sm:text-base">
              Practical legal advice and guidance for individuals, businesses
              and organisations, from legal consultations and document review
              to business advice and preventive legal guidance.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================================
          OVERVIEW + MATTERS WE HANDLE
      ========================================================= */}
      <section className="bg-white py-16 sm:py-10">

        <div className="mx-auto  px-6 sm:px-10 lg:px-12">

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">

            {/* LEFT — OVERVIEW */}
            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Overview
              </p>

              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
                Legal Advice and Consultation for Individuals and Businesses in Bengaluru
              </h2>

              <div className="mt-6 h-px w-14 bg-[#C5A45D]" />

              <div className="mt-7">

                <p className="text-[14px] leading-7 text-[#444444]">
                  Legal advisory services provide clients with practical
                  guidance to understand their legal position, obligations,
                  rights and available options. Falcon Lex Legal is a Bengaluru
                  law firm providing legal consultations and advisory
                  assistance to individuals, businesses and organisations, so
                  that clients can seek guidance before making important legal
                  or commercial decisions.
                </p>

                <p className="mt-5 text-[14px] leading-7 text-[#444444]">
                  A consultation with a legal advisor in Bangalore can help you
                  understand where you stand, which documents matter and what
                  your possible next steps are. For businesses, advice may
                  cover business arrangements, commercial documents,
                  contractual obligations and transaction-related concerns,
                  along with the potential legal risks and the options
                  available.
                </p>

                <p className="mt-5 text-[14px] leading-7 text-[#444444]">
                  Each matter is assessed based on the relevant facts,
                  documents, agreements and applicable legal framework, as the
                  appropriate approach depends on the specific circumstances.
                  Preliminary advice on property transactions can be followed
                  by detailed review as part of our{" "}
                  <Link href="/practice-areas/real-estate-property-law">property due diligence</Link> work, and agreements can be reviewed,
                  drafted or revised through our{" "}
                  <Link href="/practice-areas/contract-drafting">contract drafting and review</Link> practice.
                  Advocates <Link href="/advocates/kishan-shetty">Kishan Shetty S.R.</Link> and{" "}
                  <Link href="/advocates/yashwanth-ovarsu">Yashwanth Ovarsu</Link> both include advisory work in their practice.
                </p>

              </div>

            </div>


            {/* RIGHT — MATTERS */}
            <div className="rounded-2xl bg-[#0A0A0A] p-7 sm:p-4">

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Practice Focus
              </p>

              <h2 className="mt-2 font-serif text-2xl leading-tight text-white sm:text-3xl">
                Legal Advisory Matters We Assist With
              </h2>

              <div className="mt-6 h-px w-14 bg-[#C5A45D]" />

              <div className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">

                {matters.map((matter) => (
                  <div
                    key={matter}
                    className="group flex items-start gap-3"
                  >

                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A45D]" />

                    <h3 className="text-[13px] leading-6 text-white/80 transition-colors duration-200 group-hover:text-[#C5A45D]">
                      {matter}
                    </h3>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          OUR SERVICES
      ========================================================= */}
      <section className="bg-white py-16 sm:py-20">

        <div className="mx-auto  px-6 sm:px-10 lg:px-12">

          <div className="text-center">

            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Our Services
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
              Our Legal Advisory Services
            </h2>

            <p className="mx-auto mt-4  text-[13px] leading-7 text-[#666666]">
              Practical legal assistance covering consultations, legal document
              review, business advisory and preventive legal guidance in
              Bengaluru.
            </p>

          </div>


          {/* SERVICES — 4 COLUMN */}
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">

            {services.map((service) => (
              <div
                key={service.number}
                className="group border border-[#D8D4CB] px-5 py-5 transition-all duration-300 hover:border-[#C5A45D]"
              >

                <div className="grid grid-cols-[40px_1fr] gap-3">

                  <div>

                    <span className="text-[10px] font-semibold tracking-[2px] text-[#C5A45D]">
                      {service.number}
                    </span>

                  </div>

                  <div>

                    <h3 className="font-serif text-lg leading-tight text-[#0A0A0A] transition-colors duration-300 group-hover:text-[#C5A45D]">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-[12px] leading-6 text-[#666666]">
                      {service.text}
                    </p>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* =========================================================
          WHEN TO CONSULT — WHITE (reuses this page's existing section classes)
      ========================================================= */}
      <section className="bg-white py-16 sm:py-20">

        <div className="mx-auto px-6 sm:px-10 lg:px-12">

          <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">

            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Early Legal Advice
              </p>

              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
                When Should You Consult a Legal Advisor?
              </h2>

            </div>

            <div className="space-y-4 text-[13px] leading-7 text-[#666666]">

              <p>
                Legal notices and responses: if you receive a legal notice, a
                consultation can help you understand what it alleges or
                demands, assess the relevant documents and consider an
                appropriate response.
              </p>

              <p>
                Agreements, transactions and compliance: before signing an
                agreement or entering into a transaction, a review can help
                identify unclear obligations, potential liabilities and
                termination provisions, and clarify the legal requirements that
                may apply to the matter.
              </p>

              <p>
                Risk assessment and preventive advice: early legal review can
                help identify possible risks and clarify obligations before
                important decisions are made, although no advice can guarantee
                that a dispute will never arise.
              </p>

              <p>
                Pre-litigation strategy: before starting proceedings or
                responding to a dispute, advice can help assess the claim, the
                evidence and any time limits, and whether negotiation or
                settlement may be explored first.
              </p>

              <p>
                Preparing for a consultation: it helps to bring a short summary
                of your concern, important dates and events, relevant contracts
                or agreements, any legal notices and responses, correspondence,
                transaction or payment records, and previous legal documents or
                court orders if there are any. Not every document is needed for
                a first consultation. Consultations are available by
                appointment at our office in Bengaluru, and e-consultation can
                also be arranged.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          APPROACH
      ========================================================= */}
      <section className="bg-[#0A0A0A] py-12 sm:py-10">

        <div className="mx-auto px-6 sm:px-10 lg:px-12">

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">

            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Legal Advisory Approach
              </p>

              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#F5F1E8] sm:text-4xl">
                Our Approach to Legal Advisory
              </h2>

            </div>

            <div className="space-y-4 text-[13px] leading-7 text-[#AAB7BF]">

              <p>
                Effective legal advisory requires a clear understanding of
                the facts, documents, contractual obligations and objectives
                involved in a matter. A structured review helps identify
                relevant legal issues and potential risks.
              </p>

              <p>
                 Our approach focuses on understanding the client&apos;s
                circumstances, reviewing the relevant documents and providing
                practical legal guidance that helps clients make informed
                decisions and address potential issues at an early stage.
              </p>

              <p>
                Where a matter needs specialised assistance, we explain the
                next steps and the relevant practice area, such as{" "}
                <Link href="/practice-areas/civil-litigation">civil litigation</Link>,{" "}
                <Link href="/practice-areas/criminal-litigation">criminal litigation</Link>,{" "}
                <Link href="/practice-areas/rera-litigation">RERA complaints</Link>,{" "}
                <Link href="/practice-areas/commercial-litigation">commercial disputes</Link>,{" "}
                <Link href="/practice-areas/banking-sarfaesi">banking and SARFAESI matters</Link>,{" "}
                <Link href="/practice-areas/family-matrimonial-law">family and matrimonial matters</Link>{" "}
                or{" "}
                <Link href="/practice-areas/arbitration-mediation">arbitration and mediation</Link>.{" "}
                <Link href="/#contact">Contact Falcon Lex Legal</Link> to
                schedule a legal consultation in Bangalore.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          FAQ
      ========================================================= */}
      <section className="bg-white py-16 sm:py-20">

        <div className="mx-auto px-6 sm:px-10 lg:px-12">

          <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">

            {/* LEFT */}
            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                FAQs
              </p>

              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
                Frequently Asked Questions
                <br />
                About Legal Advisory
              </h2>

              <p className="mt-4 max-w-sm text-[13px] leading-7 text-[#666666]">
                Answers to common questions about legal consultations,
                document review, business advisory and preventive legal advice.
              </p>

            </div>


            {/* RIGHT */}
            <div className="divide-y divide-[#D8D4CB] border-y border-[#D8D4CB]">

              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group py-4"
                >

                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-base text-[#0A0A0A]">

                    {faq.question}

                    <span className="shrink-0 text-xl font-light text-[#C5A45D] transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>

                  </summary>

                  <p className="mt-3 text-[13px] leading-7 text-[#666666]">
                    {faq.answer}
                  </p>

                </details>
              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          SIMPLE CONTACT / CTA
      ========================================================= */}
      <section className="bg-[#F7F5F0]">

        <div className="mx-auto  px-6 py-8 sm:px-10 lg:px-12">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Legal Consultation
              </p>

              <h2 className="mt-2 font-serif text-xl text-[#0A0A0A] sm:text-2xl">
                Need Professional Legal Advice?
              </h2>

              <p className="mt-1 text-[12px] leading-6 text-[#666666]">
                Consult with our team by appointment or meet us at our office.
              </p>

            </div>

            <Link
              href="/#contact"
              className="inline-flex shrink-0 items-center justify-center border border-[#C5A45D] bg-[#C5A45D] px-6 py-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#0A0A0A] transition hover:bg-transparent hover:text-[#0A0A0A]"
            >
              Book a Consultation
            </Link>

          </div>

        </div>

      </section>


      {/* =========================================================
          FOOTER
      ========================================================= */}
      <Footer />

    </main>
  );
}
