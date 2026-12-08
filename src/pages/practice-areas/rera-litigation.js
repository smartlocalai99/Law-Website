import Link from "next/link";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { practiceAreaSchemas } from "@/lib/schema";

const SEO_TITLE = "RERA Lawyer in Bangalore | Falcon Lex Legal";
const SEO_DESCRIPTION =
  "Looking for a RERA lawyer in Bangalore? Falcon Lex Legal assists with K-RERA complaints, delayed possession, builder disputes, refund claims, compensation and RERA appeals.";

export default function ReraLitigation() {
  const matters = [
    "RERA Complaints and Proceedings",
    "Builder and Developer Disputes",
    "Delayed Possession Claims",
    "Refund and Compensation Claims",
    "Defective Construction and Quality Disputes",
    "Agreement for Sale and Allotment Disputes",
    "RERA Appeals and Related Proceedings",
    "Enforcement of RERA Orders",
  ];

  const services = [
    {
      number: "01",
      title: "Delayed Possession Complaints",
      text: "RERA complaints for delayed possession under Section 18, seeking interest for every month of delay or, where the allottee chooses to withdraw, a refund with interest.",
    },
    {
      number: "02",
      title: "Refund & Interest Claims",
      text: "Claims for refund of the amount paid, with interest at the rate prescribed under the Karnataka RERA rules, where the promoter fails to complete the project or give possession as agreed.",
    },
    {
      number: "03",
      title: "Compensation Claims",
      text: "Applications before the adjudicating officer under Sections 71 and 72 for compensation, including for structural defects under Section 14(3) and other failures of the promoter.",
    },
    {
      number: "04",
      title: "Representation Before K-RERA",
      text: "Drafting complaints under Section 31, replies and applications, and representation at hearings before the Karnataka Real Estate Regulatory Authority and its adjudicating officer.",
    },
    {
      number: "05",
      title: "RERA Appeals Before KREAT",
      text: "Appeals and replies before the Karnataka Real Estate Appellate Tribunal under Section 44, and further appeals to the High Court of Karnataka under Section 58.",
    },
    {
      number: "06",
      title: "Execution & Recovery of Orders",
      text: "Execution and recovery proceedings where a builder fails to comply with a RERA order, including recovery as arrears of land revenue under Section 40.",
    },
  ];

  const faqs = [
    {
      question: "How do I find a RERA lawyer in Bangalore?",
      answer:
        "Look for an advocate who regularly appears before K-RERA, its adjudicating officer and KREAT, understands the RERA Act and the Karnataka rules, and can explain which forum and relief suit your case, along with the fees and likely steps. Falcon Lex Legal is a Bengaluru law firm that assists homebuyers and allottees with RERA matters, and you can contact the firm by phone, WhatsApp or email to schedule a consultation.",
    },
    {
      question: "How can I file a RERA complaint in Karnataka?",
      answer:
        "Any aggrieved person, such as an allottee, may file a complaint under Section 31 of the Real Estate (Regulation and Development) Act, 2016 for a violation of the Act, the rules or the regulations. In Karnataka, complaints are filed with the Karnataka Real Estate Regulatory Authority (K-RERA) in the prescribed form, with the prescribed fee and supporting documents. Claims for refund or delay interest are generally decided by the Authority, while claims for compensation are decided by the adjudicating officer, so the forum depends on the relief sought.",
    },
    {
      question: "What can I do if a builder delays possession?",
      answer:
        "First check the possession date in the agreement for sale and whether the project's completion date has been extended on the K-RERA website. Keep records of payments and correspondence, and consider writing to the builder. Under Section 18 of the RERA Act, you may then choose to stay in the project and claim interest for every month of delay until possession, or withdraw and seek a refund with interest, along with compensation where applicable. Which option is more suitable depends on the stage of the project and your circumstances.",
    },
    {
      question: "Can I claim a refund from a builder under RERA?",
      answer:
        "In appropriate cases, yes. Under Section 18(1) of the RERA Act, if the promoter fails to complete the project or is unable to give possession in accordance with the agreement for sale, an allottee who wishes to withdraw may seek a refund of the amount paid with interest at the prescribed rate. A refund is not automatic: it depends on the agreement, the circumstances of the delay and the allottee's own compliance, and the Authority decides each case on its facts.",
    },
    {
      question: "Can I claim interest for delayed possession?",
      answer:
        "Where an allottee does not wish to withdraw from the project, Section 18(1) of the RERA Act provides for interest for every month of delay until possession is handed over, at the rate prescribed under the rules. In Karnataka, the RERA rules set this rate at the State Bank of India's highest marginal cost of lending rate (MCLR) plus two percent, and the same rate is generally applied to interest on refunds. Whether delay interest is payable, and from which date, depends on the agreement and the circumstances of the delay.",
    },
    {
      question: "Who decides RERA compensation claims?",
      answer:
        "Under Sections 71 and 72 of the RERA Act, compensation claims are adjudged by the adjudicating officer, who considers factors such as the extent of loss and any unfair advantage gained by the promoter. In Newtech Promoters and Developers Pvt. Ltd. v. State of Uttar Pradesh (2021), the Supreme Court held that the Authority may direct refund and interest, while compensation is to be decided by the adjudicating officer.",
    },
    {
      question: "What documents are required to file a RERA complaint?",
      answer:
        "Usually the agreement for sale, the allotment letter or booking form, payment receipts and bank statements, any home loan documents, correspondence and notices exchanged with the builder, the project's K-RERA registration details, any possession letter or occupancy certificate, and photographs or reports of defects where relevant. The exact documents depend on the relief sought.",
    },
    {
      question: "Can a builder challenge a RERA order?",
      answer:
        "Yes. Any person aggrieved by an order of K-RERA or its adjudicating officer, including a builder, may appeal to the Karnataka Real Estate Appellate Tribunal (KREAT) under Section 44 of the RERA Act. However, under the proviso to Section 43(5), a promoter must first deposit at least thirty percent of the penalty, or a higher percentage fixed by the Tribunal, or the total amount payable to the allottee including interest and compensation, before the appeal is heard. A further appeal to the High Court may lie under Section 58 on limited grounds.",
    },
    {
      question: "How can I appeal a K-RERA order?",
      answer:
        "An appeal against an order of K-RERA or its adjudicating officer is filed before KREAT under Section 44 of the RERA Act, along with a copy of the order and the prescribed fee. Section 44(2) provides for the appeal to be filed within sixty days from the date the order is received, although the Tribunal may admit a delayed appeal if sufficient cause is shown. Because time limits are strict, it is advisable to seek advice as soon as the order is received.",
    },
    {
      question: "What happens if a builder does not comply with a RERA order?",
      answer:
        "Under Section 40 of the RERA Act, interest, penalty or compensation that remains unpaid can be recovered as arrears of land revenue. The Act also provides for penalties where a promoter fails to comply with orders of the Authority (Section 63) or the Appellate Tribunal (Section 64). In practice, recovery through the revenue authorities can take time, so regular follow-up of the execution proceedings is often needed.",
    },
    {
      question: "What if I notice structural defects after taking possession?",
      answer:
        "Under Section 14(3) of the RERA Act, if a structural defect or a defect in workmanship, quality or services is brought to the builder's notice within five years from the date of handing over possession, the builder is required to rectify it within thirty days without further charge. If the builder does not do so, the allottee may seek appropriate compensation. Whether a particular defect is covered depends on its nature and cause.",
    },
    {
      question: "Does RERA apply to my housing project?",
      answer:
        "Most real estate projects must be registered under Section 3 of the RERA Act. The Act exempts projects where the land to be developed does not exceed 500 square metres or the number of apartments does not exceed eight, including all phases, although authorities have differed on how this exemption is read. You can check whether a project is registered on the K-RERA website, and the position for a particular project depends on its facts.",
    },
    {
      question: "Can I approach the consumer commission instead of RERA?",
      answer:
        "Yes. In Imperia Structures Ltd. v. Anil Patni (2020), the Supreme Court held that the RERA Act does not bar remedies under consumer protection law, so a homebuyer may choose between a consumer commission and the RERA authority. The more suitable forum depends on the relief sought and the facts, and pursuing the same claim in two forums at once should generally be avoided.",
    },
    {
      question: "Does Falcon Lex Legal assist with RERA matters across Karnataka?",
      answer:
        "Yes. Falcon Lex Legal is based in Bengaluru, where K-RERA and KREAT are located, and assists homebuyers and allottees with RERA complaints, appeals and execution proceedings concerning registered projects across Karnataka. Our office is at Plazzo Retail Mall, Commercial Street, Bengaluru 560001. Consultations are available by appointment at the office, and e-consultation can also be arranged.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F1E8]">
      <Seo title={SEO_TITLE} description={SEO_DESCRIPTION} path="/practice-areas/rera-litigation" />
      <JsonLd data={practiceAreaSchemas({ name: "RERA Litigation", path: "/practice-areas/rera-litigation", description: SEO_DESCRIPTION, faqs })} />
      {/* HERO */}
      <section className="relative min-h-[520px] overflow-hidden bg-[#0A0A0A]">
        <img
          src="/rera-litigation.jpg"
          alt="Lawyer signing property documents beside a gavel, with apartment buildings in the background, representing RERA legal assistance in Bengaluru"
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
              RERA Lawyers in Bangalore
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#D0D6D9] sm:text-lg">
              Legal representation for homebuyers and allottees in K-RERA
              complaints, delayed possession, refund and compensation claims,
              builder disputes, appeals and enforcement of RERA orders in
              Karnataka.
            </p>
          </div>
        </div>
      </section>

      {/* OVERVIEW + MATTERS */}
      <section className="bg-white py-20 sm:py-12">
        <div className="mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
            {/* OVERVIEW */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Overview
              </p>

              <h2 className="mt-4 font-serif text-4xl leading-tight text-[#0A0A0A] sm:text-5xl">
                RERA Legal Services and Representation in Bangalore
              </h2>

              <div className="mt-7 h-px w-16 bg-[#C5A45D]" />

              <div className="mt-8">
                <p className="text-[15px] leading-8 text-[#444444]">
                  RERA litigation involves legal proceedings under the Real
                  Estate (Regulation and Development) Act, 2016 arising from
                  disputes between homebuyers, allottees, promoters and other
                  parties involved in registered real estate projects. In
                  Karnataka, the Karnataka Real Estate Regulatory Authority
                  (K-RERA) registers projects and agents, publishes project
                  details on its website and hears complaints about violations
                  of the Act. Complaints are decided by K-RERA or its
                  adjudicating officer and, on appeal, by the Karnataka Real
                  Estate Appellate Tribunal (KREAT). Both K-RERA and KREAT are
                  located in Bengaluru and deal with registered real estate
                  projects across Karnataka.
                </p>

                <p className="mt-6 text-[15px] leading-8 text-[#444444]">
                  You may need a RERA lawyer in Bangalore if your builder has
                  delayed possession, changed the sanctioned plans or
                  specifications without the required consent, refused a refund,
                  handed over a flat with structural defects, or failed to
                  comply with a RERA order. As RERA advocates in Bangalore,
                  Falcon Lex Legal assists homebuyers and allottees in
                  understanding their rights, assessing the statutory and
                  contractual remedies, and pursuing RERA complaints against
                  builders and developers before the relevant authority or
                  appellate forum.
                </p>

                <p className="mt-6 text-[15px] leading-8 text-[#444444]">
                  Each matter is evaluated based on the project documents,
                  agreements, payment records, correspondence and the specific
                  circumstances of the dispute. Our office is on Commercial
                  Street in central Bengaluru, and RERA consultations are
                  available by appointment.
                </p>

                <p className="mt-6 text-[15px] leading-8 text-[#444444]">
                  Advocates <Link href="/advocates/kishan-shetty">Kishan Shetty S.R.</Link> and <Link href="/advocates/yashwanth-ovarsu">Yashwanth Ovarsu</Link> both include RERA matters in their
                  practice. For property purchases, title verification and
                  property disputes outside RERA, see our{" "}
                  <Link href="/practice-areas/real-estate-property-law">real estate and property law</Link> practice,
                  and for general legal consultation, our{" "}
                  <Link href="/practice-areas/legal-advisory">legal advisory</Link> practice.
                </p>
              </div>
            </div>

            {/* MATTERS */}
            <div className="rounded-2xl bg-[#0A0A0A] p-8 sm:p-10 lg:p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Practice Focus
              </p>

              <h2 className="mt-1 font-serif text-3xl leading-tight text-white sm:text-4xl">
                RERA Matters We Handle
              </h2>

              <div className="mt-7 h-px w-16 bg-[#C5A45D]" />

              <div className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {matters.map((matter) => (
                  <div
                    key={matter}
                    className="group flex items-start gap-3"
                  >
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
              Our RERA Legal Services
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#666666]">
              Whether you need a RERA complaint lawyer in Bangalore for delayed
              possession, help with a refund from your builder or an appeal
              before KREAT, we assist homebuyers at each stage of RERA
              proceedings.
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
                Our Approach to RERA Litigation
              </h2>
            </div>

            <div className="space-y-4 text-sm leading-7 text-[#AAB7BF]">
              <p>
                Every RERA matter turns on the agreement for sale, the
                project&apos;s registration details and the payment and
                possession timeline. Our approach generally involves the
                following stages.
              </p>

              <p>
                1. Case assessment: reviewing the agreement for sale, allotment
                letter, payment receipts, the project&apos;s K-RERA
                registration and correspondence with the builder, and
                identifying the remedies available.
              </p>

              <p>
                2. Forum and relief: identifying whether the claim is for
                refund or delay interest before K-RERA, compensation before
                the adjudicating officer, or both.
              </p>

              <p>
                3. Drafting and filing: preparing the complaint under Section
                31 with supporting documents and a clear statement of the
                relief sought, and replying to objections raised by the
                builder.
              </p>

              <p>
                4. Hearings: representing the client at hearings before K-RERA
                or the adjudicating officer and presenting written and oral
                submissions.
              </p>

              <p>
                5. Appeals and enforcement: filing or responding to appeals
                before KREAT, and pursuing execution and recovery where an
                order is not complied with.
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
                Delayed Possession, Refund &amp; Compensation
              </p>

              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
                Why Seek Legal Assistance for RERA Matters?
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-8 text-[#444444]">
              <p>
                RERA gives homebuyers specific statutory remedies, but the
                procedure matters. Under Section 18 of the Act, an allottee
                who withdraws from a delayed project may claim a refund of the
                amount paid with interest, while an allottee who stays may
                claim interest for every month of delay until possession. In
                Newtech Promoters and Developers Pvt. Ltd. v. State of Uttar
                Pradesh (2021), the Supreme Court held that refund and interest
                may be directed by the Authority, while compensation is decided
                by the adjudicating officer under Sections 71 and 72.
              </p>

              <p>
                The outcome depends on the agreement, the reasons for the delay
                and the allottee&apos;s own compliance, including timely
                payments under Section 19. Builders may raise objections such
                as extensions of the project, force majeure or defaults by the
                allottee, which need to be answered with documents.
              </p>

              <p>
                Appeals and enforcement have their own requirements. An appeal
                to KREAT must be filed within the time allowed under Section
                44, a promoter filing an appeal must make the pre-deposit
                required under Section 43(5), and recovery of unpaid amounts
                under Section 40 often needs follow-up with the revenue
                authorities.
              </p>

              <p>
                We explain these issues clearly and give a realistic
                assessment of the matter. No refund, compensation or order can
                be guaranteed.{" "}
                <Link href="/#contact">Contact Falcon Lex Legal</Link> to
                arrange a RERA legal consultation in Bangalore.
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
                About RERA
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-[#666666]">
                Answers to common questions about RERA complaints, builder
                disputes, refunds, compensation, appeals and legal
                representation in Karnataka.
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
                RERA Legal Consultation in Bangalore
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
