import Link from "next/link";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { practiceAreaSchemas } from "@/lib/schema";

const SEO_TITLE = "Criminal Lawyer in Bangalore | Falcon Lex Legal";
const SEO_DESCRIPTION =
  "Looking for a criminal lawyer in Bangalore? Falcon Lex Legal provides legal assistance for bail, anticipatory bail, FIR quashing, criminal trials and appeals.";

export default function CriminalLitigation() {

  const services = [
  {
    number: "01",
    title: "Criminal Defence and Court Representation",
    text: "Defence of persons accused in criminal cases before Magistrate Courts, Sessions Courts and the High Court of Karnataka, from the first appearance to final arguments.",
  },
  {
    number: "02",
    title: "Bail and Anticipatory Bail Applications",
    text: "Regular bail applications after arrest, and anticipatory bail applications under Section 482 of the BNSS where a person apprehends arrest for a non-bailable offence.",
  },
  {
    number: "03",
    title: "FIR Quashing and Criminal Proceedings",
    text: "Petitions before the High Court of Karnataka under Section 528 of the BNSS seeking to quash an FIR or criminal proceedings in appropriate cases.",
  },
  {
    number: "04",
    title: "Criminal Complaints and Legal Proceedings",
    text: "Advice on and drafting of police complaints and private complaints before the Magistrate, and assistance to complainants as the proceedings progress.",
  },
  {
    number: "05",
    title: "Criminal Trial Representation",
    text: "Representation at the framing of charges, examination and cross-examination of witnesses, defence evidence and final arguments in criminal trials.",
  },
  {
    number: "06",
    title: "Discharge Applications",
    text: "Applications seeking discharge before charges are framed, where the material on record does not disclose sufficient grounds to proceed against the accused.",
  },
  {
    number: "07",
    title: "Criminal Appeals and Revision Petitions",
    text: "Appeals against conviction or acquittal and criminal revision petitions challenging orders of criminal courts, within the prescribed time limits.",
  },
  {
    number: "08",
    title: "Cheque Bounce Cases",
    text: "Complaints and defence in cheque dishonour cases under Section 138 of the Negotiable Instruments Act, 1881, including the statutory demand notice.",
  },
  {
    number: "09",
    title: "White-Collar Crime Matters",
    text: "Representation in matters involving allegations such as cheating, criminal breach of trust and forgery, including bail and quashing proceedings where appropriate.",
  },
];

  const faqs = [
    {
      question: "What is criminal litigation?",
      answer:
        "Criminal litigation covers court proceedings concerning alleged offences, from registration of an FIR or a private complaint, investigation and bail, to trial, judgment, appeals and revisions. Since 1 July 2024, offences are largely defined in the Bharatiya Nyaya Sanhita, 2023 (BNS) and criminal procedure is governed by the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS), which replaced the Indian Penal Code and the Code of Criminal Procedure.",
    },
    {
      question: "How do I find a criminal lawyer in Bangalore?",
      answer:
        "Look for an advocate enrolled with the Karnataka State Bar Council who regularly appears in criminal courts, can explain the procedure and options that apply to your case, and is clear about fees and next steps. Falcon Lex Legal is a Bengaluru law firm that represents clients in criminal matters, and you can contact the firm by phone, WhatsApp or email to schedule a consultation.",
    },
    {
      question: "What should I do if an FIR is registered against me?",
      answer:
        "Do not ignore it. Obtain a copy of the FIR, which is usually available from the police station or, in many cases, online. Avoid contacting the complainant or witnesses about the case, preserve relevant documents and messages, and consult a criminal advocate promptly. Depending on the offences alleged, the options may include applying for anticipatory bail, responding to a notice of appearance issued by the police under Section 35 of the BNSS, or seeking quashing of the FIR before the High Court.",
    },
    {
      question: "Can I apply for anticipatory bail in Bangalore?",
      answer:
        "Yes. A person who has reason to believe they may be arrested for a non-bailable offence may apply for anticipatory bail under Section 482 of the BNSS (formerly Section 438 CrPC) before the Sessions Court in Bengaluru or the High Court of Karnataka. Courts generally consider factors such as the nature and gravity of the accusation, the applicant's antecedents and the likelihood of the applicant fleeing from justice, and may impose conditions. Whether anticipatory bail is granted is at the court's discretion.",
    },
    {
      question: "What is the difference between regular bail and anticipatory bail?",
      answer:
        "Regular bail is sought after a person has been arrested or is in custody. In bailable offences it is a matter of right under Section 478 of the BNSS, while in non-bailable offences it is at the court's discretion under Sections 480 and 483. Anticipatory bail is sought before arrest under Section 482 of the BNSS by a person who apprehends arrest for a non-bailable offence; if it is granted, the person is released on bail in the event of arrest.",
    },
    {
      question: "Can a High Court quash an FIR?",
      answer:
        "Yes, in appropriate cases. The High Court of Karnataka may quash an FIR or criminal proceedings in exercise of its inherent powers under Section 528 of the BNSS (formerly Section 482 CrPC). In State of Haryana v. Bhajan Lal (1992), the Supreme Court set out illustrative categories, such as where the allegations, even if accepted as they stand, do not disclose an offence, or where the proceedings are manifestly malicious. Proceedings may also be quashed in some cases where the parties have genuinely settled a dispute that is essentially private in nature. The power is used sparingly and depends on the facts of each case.",
    },
    {
      question: "What happens after a criminal complaint is filed?",
      answer:
        "If a complaint to the police discloses a cognizable offence, an FIR is generally registered under Section 173 of the BNSS, followed by investigation and a police report, which may be a chargesheet or a closure report. If the police do not act, the complainant may approach the Superintendent of Police and then the Magistrate. In a private complaint filed before a Magistrate under Section 223 of the BNSS, the Magistrate examines the complainant, gives the accused an opportunity of being heard before taking cognizance, and may then issue summons if there are sufficient grounds to proceed. You can seek legal advice before filing a complaint to understand the legal position and the appropriate course of action.",
    },
    {
      question: "Can a criminal case be appealed?",
      answer:
        "Yes, in most cases. A convicted person may appeal to the higher court under Chapter XXXI of the BNSS, the State may appeal against an acquittal, and a victim has a right of appeal against an acquittal, conviction for a lesser offence or inadequate compensation. A criminal revision petition may also be filed to challenge the correctness, legality or propriety of an order. No appeal lies in certain petty cases or in some cases where the accused has pleaded guilty, and strict time limits apply.",
    },
    {
      question: "What is a discharge application in a criminal case?",
      answer:
        "A discharge application asks the court to release the accused before charges are framed, on the ground that the material on record does not disclose sufficient grounds to proceed. In Sessions cases it may be filed under Section 250 of the BNSS, and in warrant cases instituted on a police report under Section 262, generally within 60 days of the relevant stage. If the application is rejected, the court proceeds to frame charges and the trial continues.",
    },
    {
      question: "What documents should I bring when consulting a criminal advocate?",
      answer:
        "Bring whatever relates to the matter, such as a copy of the FIR or complaint, any police notice, summons or warrant, the chargesheet if one has been filed, earlier court orders including bail orders, relevant correspondence, messages, agreements or bank records, and your identity proof. For a cheque bounce case, bring the cheque, the bank's return memo and copies of any legal notice and reply. A short note of dates and events is also helpful.",
    },
    {
      question: "Does Falcon Lex Legal handle criminal cases in Bengaluru?",
      answer:
        "Yes. Falcon Lex Legal is a Bengaluru law firm that represents clients in criminal matters before Magistrate Courts, District and Sessions Courts and the High Court of Karnataka, including bail and anticipatory bail, FIR quashing, criminal complaints, trials, discharge applications, appeals and revisions, cheque bounce cases and white-collar crime matters. Consultations, including e-consultation, are available by prior appointment.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F1E8]">
      <Seo title={SEO_TITLE} description={SEO_DESCRIPTION} path="/practice-areas/criminal-litigation" />
      <JsonLd data={practiceAreaSchemas({ name: "Criminal Litigation", path: "/practice-areas/criminal-litigation", description: SEO_DESCRIPTION, faqs })} />

      {/* =========================================================
          HERO — SAME AS CIVIL
      ========================================================= */}
      <section className="relative min-h-[520px] overflow-hidden bg-[#0A0A0A]">

        <img
          src="/criminal-litigation.jpg"
          alt="Criminal law book with a judge's gavel and handcuffs, representing criminal litigation in Bengaluru"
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
              Criminal Lawyers in Bangalore
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#D0D6D9] sm:text-lg">
              Representation in bail and anticipatory bail matters, petitions
              to quash FIRs, criminal trials, appeals and related court
              proceedings, with a structured and practical legal approach.
            </p>

          </div>
        </div>
      </section>


      {/* =========================================================
          OVERVIEW + MATTERS WE HANDLE — SAME AS CIVIL
      ========================================================= */}
      <section className="bg-white py-20 sm:py-12">
        <div className="mx-auto px-6 sm:px-10 lg:px-12">

          <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">

            {/* =====================================================
                LEFT — OVERVIEW
            ===================================================== */}
            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Overview
              </p>

              <h2 className="mt-4 font-serif text-4xl leading-tight text-[#0A0A0A] sm:text-5xl">
                Experienced Criminal Advocates in Bangalore
              </h2>

              <div className="mt-7 h-px w-16 bg-[#C5A45D]" />

              <div className="mt-8">

                <p className="text-[15px] leading-8 text-[#444444]">
                  Criminal litigation concerns proceedings arising from
                  alleged offences, from the registration of an FIR or a
                  complaint and the police investigation, to bail, trial,
                  judgment and appeal. Each stage has its own procedure and
                  time limits under the Bharatiya Nagarik Suraksha Sanhita,
                  2023, so careful assessment of the facts, documents and
                  applicable law matters from the outset.
                </p>

                <p className="mt-6 text-[15px] leading-8 text-[#444444]">
                  You may need a criminal lawyer in Bangalore if an FIR has
                  been registered against you, if you fear arrest, if you
                  have received a police notice or court summons, or if you
                  wish to file a criminal complaint. As criminal litigation
                  lawyers in Bangalore, Falcon Lex Legal assists clients from
                  the first consultation through bail applications, quashing
                  petitions, trials and appellate or revision proceedings.
                  Advocates{" "}
                  <Link href="/advocates/kishan-shetty">Kishan Shetty S.R.</Link> and <Link href="/advocates/yashwanth-ovarsu">Yashwanth Ovarsu</Link> both include criminal litigation in their
                  practice.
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
                Criminal Litigation Matters
              </p>

              {/* Gold divider */}
              <div className="mt-7 h-px w-16 bg-[#C5A45D]" />

              {/* Matters List */}
              <div className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">

                {[
                  "Criminal Complaints",
                  "FIR & Criminal Proceedings",
                  "Bail Applications",
                  "Anticipatory Bail",
                  "Regular Bail",
                  "Quashing of FIRs",
                  "Criminal Trials",
                  "Discharge Applications",
                  "Acquittal Matters",
                  "Criminal Appeals",
                  "Criminal Revisions",
                  "Cheque Bounce Cases",
                  "White-Collar Crime Matters",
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
          OUR SERVICES — SAME AS CIVIL
      ========================================================= */}
      <section className="bg-white py-20 sm:py-10">
        <div className="mx-auto px-6 sm:px-10 lg:px-12">

          {/* CENTER HEADING */}
          <div className="mx-auto text-center">

            <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Our Services
            </p>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
              Criminal Litigation Services We Provide
            </h2>

            <p className="mx-auto mt-5 text-sm leading-7 text-[#666666]">
              Whether you need a bail lawyer in Bangalore after an arrest, an
              FIR quashing advocate to challenge proceedings or a criminal
              defence lawyer in Bangalore for trial, we provide criminal court
              representation at each stage of the case.
            </p>

          </div>


          {/* =====================================================
              SERVICES — 3 COLUMN GRID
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
          APPROACH — BLACK / SAME AS CIVIL
      ========================================================= */}
     <section className="bg-[#0A0A0A] py-10 sm:py-12">
  <div className="mx-auto px-6 sm:px-10 lg:px-12">
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
          Litigation Approach
        </p>

        <h2 className="mt-4 font-serif text-3xl leading-tight text-[#F5F1E8] sm:text-4xl">
          Our Approach to Criminal Litigation
        </h2>
      </div>

      <div className="space-y-4 text-sm leading-7 text-[#AAB7BF]">
        <p>
          Criminal matters often need prompt action, particularly where
          arrest is apprehended or a notice has been issued. Our approach
          generally involves the following stages.
        </p>

        <p>
          1. Consultation and case assessment: reviewing the FIR, complaint,
          notices and documents, identifying the offences alleged and the
          stage of the case, and explaining the available legal options.
        </p>

        <p>
          2. Urgent protection: where appropriate, applying for anticipatory
          bail or regular bail, or advising on how to respond to a police
          notice of appearance.
        </p>

        <p>
          3. Challenging the proceedings: assessing whether a discharge
          application, or a petition before the High Court of Karnataka under
          Section 528 of the BNSS to quash the FIR or proceedings, is
          available on the facts of the case.
        </p>

        <p>
          4. Trial and defence: preparing for the framing of charges,
          cross-examination of prosecution witnesses, defence evidence and
          final arguments.
        </p>

        <p>
          5. Appeals and revisions: challenging a conviction, acquittal or
          other order before the higher court within the applicable time
          limits.
        </p>

        <p>
          Offences alleged to have been committed before 1 July 2024
          continue to be governed by the Indian Penal Code, and proceedings
          pending on that date may continue under the Code of Criminal
          Procedure as provided in Section 531 of the BNSS. We assess which
          law applies to each matter.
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
          Why Choose Falcon Lex Legal for Criminal Legal Representation?
        </h2>
      </div>

      <div className="space-y-4 text-[15px] leading-8 text-[#444444]">
        <p>
          Falcon Lex Legal is a Bengaluru law firm representing clients
          before Magistrate Courts, District and Sessions Courts and the High
          Court of Karnataka. Criminal litigation forms part of the practice
          of both of the firm&apos;s advocates.
        </p>

        <p>
          We assist at every stage of a criminal case, from bail and
          quashing petitions to trial, appeals and revisions, so the matter
          is handled consistently as it moves through the courts.
        </p>

        <p>
          We explain the allegations, the procedure and your options in
          clear terms and give a realistic assessment of the matter. No
          court outcome, whether bail, quashing or acquittal, can be
          guaranteed, but clients are kept informed as the case progresses.
        </p>

        <p>
          Consultations, including e-consultation, are available by prior
          appointment. <Link href="/#contact">Contact Falcon Lex Legal</Link>{" "}
          to discuss your matter with a criminal defence advocate in
          Bengaluru.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* =========================================================
          FAQ — SAME AS CIVIL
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
                About Criminal Law
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-[#666666]">
                Answers to some common questions regarding criminal litigation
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
          CONTACT — SAME AS CIVIL
      ========================================================= */}
      <section className="bg-[#0A0A0A]">

        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Legal Consultation
              </p>

              <h2 className="mt-2 font-serif text-2xl text-[#F5F1E8] sm:text-3xl">
                Discuss Your Criminal Litigation Matter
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
