import Link from "next/link";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { practiceAreaSchemas } from "@/lib/schema";

const SEO_TITLE = "Civil Litigation Lawyer in Bangalore | Falcon Lex Legal";
const SEO_DESCRIPTION =
  "Looking for a civil litigation lawyer in Bangalore? Falcon Lex Legal assists with civil suits, injunctions, money recovery claims, appeals and court representation.";

export default function CivilLitigation() {

  const services = [
    {
      number: "01",
      title: "Civil Suit Filing and Court Representation",
      text: "Drafting of plaints, written statements and applications, filing before the appropriate civil court, and representation through hearings, evidence and final arguments.",
    },
    {
      number: "02",
      title: "Injunction Suits and Stay Orders",
      text: "Suits for perpetual or mandatory injunctions, and applications for temporary injunctions or stay where a legal right needs urgent protection during proceedings.",
    },
    {
      number: "03",
      title: "Money Recovery Suits and Claims",
      text: "Legal notices and suits to recover unpaid money, including summary suits under Order XXXVII of the Code of Civil Procedure where applicable.",
    },
    {
      number: "04",
      title: "Declaratory Suits",
      text: "Suits seeking a declaration of a legal character or right under Section 34 of the Specific Relief Act, 1963, together with consequential relief where required.",
    },
    {
      number: "05",
      title: "Civil Appeals and Revision Petitions",
      text: "First and second appeals, civil revision petitions and related applications challenging decrees and orders of civil courts, within the prescribed limitation period.",
    },
    {
      number: "06",
      title: "Execution Petitions and Decree Enforcement",
      text: "Execution petitions under Order XXI of the Code of Civil Procedure to enforce civil court decrees, and representation where objections are raised in execution.",
    },
  ];

  const faqs = [
    {
      question: "What is civil litigation?",
      answer:
        "Civil litigation is the process of resolving non-criminal disputes between individuals, businesses or authorities through the civil courts. A party asks the court for a remedy such as payment of money, an injunction, a declaration of rights or enforcement of a decree. Civil proceedings are largely governed by the Code of Civil Procedure, 1908.",
    },
    {
      question: "How do I find a civil litigation lawyer in Bangalore?",
      answer:
        "Look for a civil court advocate in Bangalore who is enrolled with the Karnataka State Bar Council, regularly handles civil matters, can explain the remedies and procedure that apply to your dispute, and is clear about fees and next steps. Falcon Lex Legal is a Bengaluru law firm that represents clients in civil matters, and you can contact the firm by phone, WhatsApp or email to schedule a consultation.",
    },
    {
      question: "What documents are required to file a civil suit?",
      answer:
        "The documents depend on the type of suit, but usually include the plaint setting out the facts, cause of action and relief claimed; copies of the documents relied on, such as agreements, invoices, correspondence, notices, receipts or bank records; the names and addresses of the parties; a vakalatnama authorising the advocate; and the court fee payable under the Karnataka Court Fees and Suits Valuation Act, 1958. Under Order VII Rule 14 of the Code of Civil Procedure, documents the plaintiff relies on should generally be filed along with the plaint.",
    },
    {
      question: "How can I file a civil case in Bengaluru?",
      answer:
        "The facts and documents are first reviewed and, where appropriate, a legal notice is sent to the other party. A plaint is then drafted, the suit is valued, the court fee is paid and the plaint is filed before the court that has territorial and pecuniary jurisdiction, such as the City Civil Courts or the Court of Small Causes in Bengaluru, depending on the nature, value and location of the dispute. After scrutiny and registration, the court issues summons to the defendant. A prior notice is mandatory in some cases, for example suits against the Government or a public officer under Section 80 of the Code of Civil Procedure.",
    },
    {
      question: "Can I challenge a civil court judgment?",
      answer:
        "Yes, through the remedy the law provides. A first appeal from an original decree lies under Section 96 of the Code of Civil Procedure; a second appeal to the High Court under Section 100 is limited to a substantial question of law; a revision under Section 115 may lie in limited cases where no appeal is available; and a review may be sought before the same court under Order XLVII. Time limits are strict: under the Limitation Act, 1963, an appeal is generally to be filed within 30 days to a District Court or within 90 days to the High Court from the date of the decree or order.",
    },
    {
      question: "What is an injunction suit?",
      answer:
        "An injunction suit asks the court to order a party to refrain from doing a particular act, or in some cases to do a particular act, in order to protect a legal right. Perpetual and mandatory injunctions are governed by Sections 36 to 42 of the Specific Relief Act, 1963, and temporary injunctions while a suit is pending may be sought under Order XXXIX of the Code of Civil Procedure. An injunction is a discretionary relief, and whether it is granted depends on the facts and the court's assessment.",
    },
    {
      question: "What must be shown to get a temporary injunction?",
      answer:
        "In Dalpat Kumar v. Prahlad Singh (1992), the Supreme Court held that a party seeking a temporary injunction must generally show a prima facie case, that the balance of convenience is in their favour, and that they would suffer irreparable injury if the injunction is refused. All three are considered together, and the decision rests with the court.",
    },
    {
      question: "What is a money recovery suit?",
      answer:
        "A money recovery suit is a civil suit to recover a sum of money that is owed, such as an unpaid loan, dues for goods or services, or a refundable deposit. It may be filed as an ordinary suit or, for certain claims based on written contracts, bills of exchange or promissory notes, as a summary suit under Order XXXVII of the Code of Civil Procedure, where the defendant must obtain the court's leave to defend. Limitation periods apply, and many money claims must be filed within three years.",
    },
    {
      question: "What is an execution petition in a civil case?",
      answer:
        "If the losing party does not comply with a decree, the decree-holder can file an execution petition asking the court to enforce it under Sections 36 to 74 and Order XXI of the Code of Civil Procedure. Depending on the decree, the court may order attachment and sale of property, delivery of possession or other modes of execution. Under Article 136 of the Limitation Act, 1963, execution of most decrees must be sought within 12 years from the date the decree becomes enforceable.",
    },
    {
      question: "How long does a civil case take in India?",
      answer:
        "There is no fixed timeline. The duration depends on the type of suit, the court's workload, the number of parties and witnesses, interim applications and whether the parties cooperate. Some matters, such as urgent interim applications or cases that settle, may be resolved sooner, while contested suits can take several years. The Code of Civil Procedure sets time limits for certain steps, such as filing the written statement, but the overall time cannot be predicted with certainty.",
    },
    {
      question: "Can a civil dispute be settled outside court?",
      answer:
        "Yes. Parties may settle a civil dispute at any stage. Under Section 89 of the Code of Civil Procedure, the court may refer a dispute to arbitration, conciliation, mediation or judicial settlement, including through a Lok Adalat, where elements of a settlement exist. A lawful compromise can be recorded by the court under Order XXIII Rule 3, and the resulting decree is enforceable.",
    },
    {
      question: "When should I consult a civil advocate?",
      answer:
        "It is advisable to consult a civil advocate as early as possible: when a dispute first arises, before sending or replying to a legal notice, when you receive summons from a civil court, or well before a limitation period expires. Early advice helps preserve documents, identify the right remedy and forum, and avoid missing time limits. Falcon Lex Legal offers consultations, including e-consultation, by prior appointment.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F1E8]">
      <Seo title={SEO_TITLE} description={SEO_DESCRIPTION} path="/practice-areas/civil-litigation" />
      <JsonLd data={practiceAreaSchemas({ name: "Civil Litigation", path: "/practice-areas/civil-litigation", description: SEO_DESCRIPTION, faqs })} />

      {/* =========================================================
          HERO — KEEP AS IT IS
      ========================================================= */}
      <section className="relative min-h-[520px] overflow-hidden bg-[#0A0A0A]">

        <img
          src="/civil-litigation.jpg"
          alt="Gavel, case files and scales of justice on a lawyer's desk, representing civil litigation services in Bengaluru"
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
              Civil Litigation Lawyers in Bangalore
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#D0D6D9] sm:text-lg">
              Civil court representation in civil suits, injunctions, money
              recovery claims, appeals and execution proceedings, with a
              structured and practical legal approach.
            </p>

          </div>
        </div>
      </section>


      {/* =========================================================
    OVERVIEW + MATTERS WE HANDLE — COMBINED
========================================================= */}
<section className="bg-white py-20 sm:py-12">
  <div className="mx-auto  px-6 sm:px-10 lg:px-12">

    <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">

      {/* =====================================================
          LEFT — OVERVIEW
      ===================================================== */}
      <div>

        <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
          Overview
        </p>

        <h2 className="mt-4 font-serif text-4xl leading-tight text-[#0A0A0A] sm:text-5xl">
          Experienced Civil Litigation Advocates in Bangalore
        </h2>

        <div className="mt-7 h-px w-16 bg-[#C5A45D]" />

        <div className="mt-8 ">

          <p className="text-[15px] leading-8 text-[#444444]">
            Civil litigation is the process of resolving non-criminal
            disputes through the courts, where one party asks the court to
            enforce a right, recover money, restrain an unlawful act or
            declare a legal status. Civil cases follow the Code of Civil
            Procedure, 1908 and the time limits set by the Limitation Act,
            1963, so careful assessment of the facts, documents and
            procedure matters from the outset.
          </p>

          <p className="mt-6 text-[15px] leading-8 text-[#444444]">
            You may need a civil lawyer in Bangalore if money owed to you
            has not been paid, if someone is interfering with your legal
            rights, if you have received summons in a civil suit, or if you
            wish to challenge or enforce a civil court decree. Falcon Lex
            Legal is a Bengaluru law firm assisting individuals and
            businesses from initial case assessment and drafting through
            court proceedings, interim applications, appeals and execution.
            Advocates <Link href="/advocates/kishan-shetty">Kishan Shetty S.R.</Link> and{" "}
            <Link href="/advocates/yashwanth-ovarsu">Yashwanth Ovarsu</Link> both include civil litigation in their practice.
          </p>

          <p className="mt-6 text-[15px] leading-8 text-[#444444]">
            Disputes centred on title or{" "}
            <Link href="/practice-areas/real-estate-property-law">possession of property</Link>{" "}
            are handled under our Real Estate &amp; Property Law practice,
            and business disputes under{" "}
            <Link href="/practice-areas/commercial-litigation">Commercial Litigation</Link>.
          </p>

        </div>

      </div>


      {/* =====================================================
          RIGHT — MATTERS WE HANDLE
      ===================================================== */}
<div className="rounded-2xl bg-[#0A0A0A] p-8 sm:p-10 lg:p-5">

  {/* Label */}
  <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
    Matters We Handle
  </p>

  {/* Heading (visual heading only; kept out of the H2 outline) */}
  <p className="mt-1 font-serif text-3xl leading-tight text-white sm:text-4xl">
    Civil Litigation Matters
  </p>

  {/* Gold divider */}
  <div className="mt-7 h-px w-16 bg-[#C5A45D]" />

  {/* Matters List */}
  <div className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">

    {[
      "Civil Suits & Court Representation",
      "Injunction Suits",
      "Stay Applications",
      "Recovery Suits & Money Claims",
      "Declaratory Suits",
      "Interim Applications",
      "Civil Appeals & Revisions",
      "Execution Petitions",
    ].map((matter) => (
      <div
        key={matter}
        className="group flex items-start gap-3"
      >
        {/* Gold bullet */}
        <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A45D]" />

        {/* Matter text */}
        <span className="text-[14px] leading-6 text-white/80 transition-colors duration-200 group-hover:text-[#C5A45D]">
          {matter}
        </span>
      </div>
    ))}

  </div>

</div>

    </div>
  </div>
</section>

      {/* =========================================================
    OUR SERVICES — WHITE / 2 COLUMN GRID
========================================================= */}
<section className="bg-white py-20 sm:py-10">
  <div className="mx-auto  px-6 sm:px-10 lg:px-12">

    {/* CENTER HEADING */}
    <div className="mx-auto text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
        Our Services
      </p>

      <h2 className="mt-4 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
        Civil Litigation Services We Provide
      </h2>

      <p className="mx-auto mt-5 text-sm leading-7 text-[#666666]">
        Whether you need a civil suit lawyer in Bangalore to file a new case,
        an injunction lawyer to protect a right urgently or a money recovery
        lawyer to pursue unpaid dues, we provide civil court representation
        at each stage of the matter.
      </p>
    </div>


    {/* =====================================================
        SERVICES — 2 COLUMN GRID
    ===================================================== */}
    <div className="mt-8 grid gap-4 md:grid-cols-3">

      {services.map((service) => (
        <div
          key={service.number}
          className="group border border-[#D8D4CB] px-5 py-5 transition-all duration-300 hover:border-[#C5A45D]"
        >

          <div className="grid grid-cols-[45px_1fr] gap-4">

            {/* NUMBER */}
            <div>
              <span className="text-[10px] font-semibold tracking-[2px] text-[#C5A45D]">
                {service.number}
              </span>
            </div>


            {/* CONTENT */}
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
      {/* =========================================================
          APPROACH — BLACK / SMALLER
      ========================================================= */}
      <section className="bg-[#0A0A0A] py-10 sm:py-12">
  <div className="mx-auto px-6 sm:px-10 lg:px-12">
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
          Litigation Approach
        </p>

        <h2 className="mt-4 font-serif text-3xl leading-tight text-[#F5F1E8] sm:text-4xl">
          Our Civil Litigation Process
        </h2>
      </div>

      <div className="space-y-4 text-sm leading-7 text-[#AAB7BF]">
        <p>
          Each civil matter is different, but most proceed through the
          following stages under the Code of Civil Procedure, 1908.
        </p>

        <p>
          1. Case assessment: reviewing the facts, documents and limitation
          period, and advising on the available remedies, the appropriate
          forum and whether a legal notice or settlement should be explored
          first.
        </p>

        <p>
          2. Pleadings and filing: drafting the plaint or written statement,
          interim applications and supporting affidavits, and filing them
          with the required court fee.
        </p>

        <p>
          3. Interim relief: seeking or opposing temporary injunctions, stay
          orders and other interim orders where urgent protection is needed.
          Whether relief is granted depends on the facts and the
          court&apos;s assessment.
        </p>

        <p>
          4. Evidence and arguments: preparing affidavits and witnesses,
          conducting cross-examination and presenting legal arguments before
          the court.
        </p>

        <p>
          5. Judgment, appeal and execution: advising on the judgment,
          pursuing or defending appeals and revisions, and filing execution
          proceedings to enforce a decree. Where settlement is possible,{" "}
          <Link href="/practice-areas/arbitration-mediation">mediation</Link>{" "}
          or a Lok Adalat may also be considered.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* =========================================================
          WHY CHOOSE — WHITE (reuses existing section classes)
      ========================================================= */}
      <section className="bg-white py-20 sm:py-12">
  <div className="mx-auto px-6 sm:px-10 lg:px-12">
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
          Why Falcon Lex Legal
        </p>

        <h2 className="mt-4 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
          Why Choose Falcon Lex Legal for Civil Litigation?
        </h2>
      </div>

      <div className="space-y-4 text-[15px] leading-8 text-[#444444]">
        <p>
          Falcon Lex Legal is a Bengaluru law firm representing clients
          before the City Civil Courts, the High Court of Karnataka and other
          appropriate forums. Civil litigation forms part of the practice of
          both of the firm&apos;s advocates.
        </p>

        <p>
          We assist at every stage of a civil case, from the legal notice
          and pleadings to evidence, civil appeals, revision petitions and
          execution, so the matter is handled consistently from start to
          finish.
        </p>

        <p>
          We explain the documents, remedies, procedure and next steps in
          clear terms and give a realistic assessment of the matter. No
          outcome or timeline can be guaranteed, but clients are kept
          informed as the case progresses.
        </p>

        <p>
          Consultations, including e-consultation, are available by prior
          appointment. <Link href="/#contact">Contact Falcon Lex Legal</Link>{" "}
          to discuss your matter with a civil case lawyer in Bangalore.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* =========================================================
          FAQ — LEFT / RIGHT
      ========================================================= */}
      <section className="bg-white py-20 sm:py-17">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

          <div className="grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">

            {/* LEFT */}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                FAQs
              </p>

              <h2 className="mt-4 font-serif text-4xl leading-tight text-[#0A0A0A] sm:text-5xl">
                Frequently Asked Questions
                <br />
                About Civil Litigation
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-[#666666]">
                Answers to some common questions regarding civil litigation
                matters and legal representation.
              </p>
            </div>


            {/* RIGHT */}
            <div className="divide-y divide-[#D8D4CB] border-y border-[#D8D4CB]">

              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group py-5"
                >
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


      {/* =========================================================
          CONTACT — SMALL STRIP
      ========================================================= */}
      <section className="bg-[#0A0A0A]">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Legal Consultation
              </p>

              <h2 className="mt-2 font-serif text-2xl text-[#F5F1E8] sm:text-3xl">
                Discuss Your Civil Litigation Matter
              </h2>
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


      {/* =========================================================
          FOOTER
      ========================================================= */}
      <Footer />

    </main>
  );
}
