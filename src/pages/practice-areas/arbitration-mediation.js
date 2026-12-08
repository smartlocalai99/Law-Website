import Link from "next/link";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { practiceAreaSchemas } from "@/lib/schema";

const SEO_TITLE = "Arbitration Lawyer in Bangalore | Falcon Lex Legal";
const SEO_DESCRIPTION =
  "Looking for an arbitration lawyer in Bangalore? Falcon Lex Legal assists with commercial arbitration, arbitrator appointments, interim relief, award challenges, enforcement and mediation.";

const matters = [
  "Commercial Arbitration",
  "Contractual and Business Disputes",
  "Arbitration Agreement and Clause Disputes",
  "Appointment of Arbitrators",
  "Arbitration Proceedings and Representation",
  "Interim Relief in Arbitration Matters",
  "Enforcement and Challenge of Arbitral Awards",
  "Mediation and Negotiated Settlements",
];

const services = [
  {
    number: "01",
    title: "Arbitration Documentation",
    text: "Preparation and review of notices invoking arbitration, statements of claim and defence, counter-claims, replies, applications and other documents required during arbitration.",
  },
  {
    number: "02",
    title: "Arbitration Representation",
    text: "Representation during arbitration proceedings, including procedural hearings, evidence, written submissions and final arguments before the arbitral tribunal.",
  },
  {
    number: "03",
    title: "Mediation and Settlement Assistance",
    text: "Assistance in negotiations and mediation with a focus on practical, commercially viable and mutually acceptable resolutions, and in recording the terms of any settlement.",
  },
  {
    number: "04",
    title: "Interim Measures and Award Remedies",
    text: "Applications for interim measures before the court or tribunal, applications for appointment of arbitrators, and proceedings to enforce or challenge arbitral awards.",
  },
];

const faqs = [
  {
    question: "What is arbitration?",
    answer:
      "Arbitration is a form of dispute resolution where parties agree to have their dispute decided by an arbitrator or arbitral tribunal instead of pursuing it through ordinary court proceedings. The tribunal's decision is called an arbitral award. In India, arbitration is governed mainly by the Arbitration and Conciliation Act, 1996, and under Section 7 an arbitration agreement must be in writing.",
  },
  {
    question: "How do I find an arbitration lawyer in Bangalore?",
    answer:
      "Look for an advocate who regularly handles arbitration matters, understands the Arbitration and Conciliation Act, 1996, and can explain the procedure, costs and options that apply to your agreement, including whether mediation or settlement may be suitable. Falcon Lex Legal is a Bengaluru law firm that assists with arbitration and mediation matters, and you can contact the firm by phone, WhatsApp or email to schedule a consultation.",
  },
  {
    question: "What types of disputes can be resolved through arbitration?",
    answer:
      "Many commercial and contractual disputes can be resolved through arbitration where there is a valid arbitration agreement, such as disputes under supply, service, construction, distribution, partnership or shareholder agreements. However, not every dispute is arbitrable. In Vidya Drolia v. Durga Trading Corporation (2020), the Supreme Court explained that matters such as criminal offences, matrimonial disputes, insolvency, testamentary matters and certain disputes reserved by statute for a specific forum are generally not arbitrable.",
  },
  {
    question: "What is the difference between arbitration and mediation?",
    answer:
      "In arbitration, the arbitrator or tribunal decides the dispute and issues an award that is binding on the parties, subject to the limited remedies available under the law. Mediation is a facilitated process in which a neutral mediator helps the parties work towards their own settlement; the mediator does not decide the dispute, and any settlement depends on the parties' agreement.",
  },
  {
    question: "What happens if the other party refuses to appoint an arbitrator?",
    answer:
      "If the agreed appointment procedure is not followed, for example where a party fails to appoint its arbitrator within thirty days of a request, an application may be made under Section 11 of the Arbitration and Conciliation Act, 1996. In a domestic arbitration, the application is made to the High Court. At this stage, the court's examination is generally limited to whether an arbitration agreement exists, and other objections are usually left for the arbitral tribunal to decide.",
  },
  {
    question: "Can a court grant interim relief during arbitration?",
    answer:
      "Yes, in appropriate cases. Under Section 9 of the Act, a party may apply to the court for interim measures, such as preservation of property, securing the amount in dispute or an injunction, before, during or after the arbitral proceedings but before the award is enforced. Once the tribunal is constituted, the court will generally not entertain such an application unless the remedy before the tribunal under Section 17 would not be efficacious. Interim relief is discretionary and depends on the facts.",
  },
  {
    question: "Can an arbitral award be challenged in India?",
    answer:
      "Yes, but only on the limited grounds set out in Section 34 of the Act, such as incapacity of a party, an invalid arbitration agreement, lack of proper notice, the award dealing with matters beyond the scope of the reference, improper composition of the tribunal or procedure, non-arbitrability, or conflict with the public policy of India, and, for domestic awards, patent illegality appearing on the face of the award. A Section 34 application is not an appeal on the merits, and the court does not re-examine the evidence as an appellate court would. The application must be filed within the time allowed under Section 34(3), which runs from the date the award is received. Orders on such applications may be appealed under Section 37.",
  },
  {
    question: "How can an arbitral award be enforced?",
    answer:
      "Under Section 36 of the Act, once the time for challenging an award has expired, or a challenge has been refused, the award may be enforced as if it were a decree of the court under the Code of Civil Procedure, 1908. Filing a challenge under Section 34 does not by itself stay enforcement; a separate application for stay must be made, and the court may grant a stay on conditions, such as a deposit in the case of a money award.",
  },
  {
    question: "What documents are required to start arbitration proceedings?",
    answer:
      "Usually the underlying contract containing the arbitration clause, the correspondence and notices exchanged between the parties, invoices, payment records and other supporting evidence, and a copy of any notice invoking arbitration. Arbitral proceedings generally commence on the date the respondent receives a request for the dispute to be referred to arbitration, as provided in Section 21 of the Act, unless the parties have agreed otherwise.",
  },
  {
    question: "Can parties settle a dispute after arbitration has started?",
    answer:
      "Yes. Under Section 30 of the Act, the arbitral tribunal may encourage settlement and, with the parties' agreement, use mediation, conciliation or other procedures during the proceedings. If the parties settle, the tribunal may record the settlement as an arbitral award on agreed terms, which has the same status and effect as any other arbitral award.",
  },
  {
    question: "Does Falcon Lex Legal assist with arbitration and mediation matters in Bengaluru?",
    answer:
      "Yes. Falcon Lex Legal is based in Bengaluru and assists individuals and businesses with arbitration, mediation and related court proceedings, including applications for interim measures, appointment of arbitrators and challenges to or enforcement of awards. The suitable forum and procedure depend on the dispute and the arbitration agreement between the parties. Consultations are available by appointment at our office, and e-consultation can also be arranged.",
  },
];

export default function ArbitrationMediation() {
  return (
    <main className="min-h-screen bg-white text-[#0A0A0A]">
      <Seo title={SEO_TITLE} description={SEO_DESCRIPTION} path="/practice-areas/arbitration-mediation" />
      <JsonLd data={practiceAreaSchemas({ name: "Arbitration & Mediation", path: "/practice-areas/arbitration-mediation", description: SEO_DESCRIPTION, faqs })} />

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[500px] overflow-hidden bg-[#0A0A0A]">

        <img
          src="/arbitration-mediation.jpg"
          alt="Arbitration and mediation legal services at Falcon Lex Legal, Bengaluru"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/95 via-[#0A0A0A]/75 to-[#0A0A0A]/30" />

        <div className="relative z-10 mx-auto flex min-h-[500px] max-w-7xl items-center px-6 py-16 sm:px-10 lg:px-12">
          <div className="max-w-3xl">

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
              Arbitration and Mediation Lawyers in Bangalore
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#D0D6D9] sm:text-base">
              Legal assistance in commercial arbitration, appointment of
              arbitrators, interim relief, enforcement and challenge of
              arbitral awards, mediation and negotiated settlements.
            </p>

          </div>
        </div>
      </section>


      {/* =========================================================
          OVERVIEW + MATTERS WE HANDLE
      ========================================================= */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">

            {/* LEFT — OVERVIEW */}
            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Overview
              </p>

              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
                Arbitration and Mediation Legal Services in Bengaluru
              </h2>

              <div className="mt-6 h-px w-14 bg-[#C5A45D]" />

              <div className="mt-7">

                <p className="text-[14px] leading-7 text-[#444444]">
                  Arbitration and mediation provide alternative approaches to
                  resolving disputes that may offer parties greater flexibility
                  and confidentiality. In arbitration, an arbitrator or
                  arbitral tribunal decides the dispute and issues an award. In
                  mediation, a neutral mediator helps the parties try to reach
                  their own settlement. Negotiation and settlement may also be
                  considered where appropriate.
                </p>

                <p className="mt-5 text-[14px] leading-7 text-[#444444]">
                  Falcon Lex Legal is a Bengaluru law firm assisting businesses
                  and individuals with arbitration, mediation and negotiated
                  settlements. As arbitration lawyers in Bangalore, we assist
                  clients in evaluating whether arbitration, mediation or
                  negotiated settlement may be appropriate for their dispute
                  and commercial objectives, and with the related proceedings
                  and documentation, including applications for appointment of
                  arbitrators, interim relief and the enforcement or challenge
                  of arbitral awards.
                </p>

                <p className="mt-5 text-[14px] leading-7 text-[#444444]">
                  Each matter is assessed based on the underlying agreement,
                  dispute-resolution clause, facts, documents and applicable
                  legal framework. Advocates <Link href="/advocates/kishan-shetty">Kishan Shetty S.R.</Link> and <Link href="/advocates/yashwanth-ovarsu">Yashwanth Ovarsu</Link> both include
                  arbitration and mediation in their practice. Arbitration
                  clauses can be prepared or reviewed before a dispute arises
                  through our{" "}
                  <Link href="/practice-areas/contract-drafting">contract drafting and review</Link>{" "}
                  practice, and business disputes without an arbitration
                  agreement are handled by our{" "}
                  <Link href="/practice-areas/commercial-litigation">commercial litigation</Link>{" "}
                  practice.
                </p>

              </div>

            </div>


            {/* RIGHT — MATTERS */}
            <div className="rounded-2xl bg-[#0A0A0A] p-7 sm:p-8">

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Practice Focus
              </p>

              <h2 className="mt-2 font-serif text-2xl leading-tight text-white sm:text-3xl">
                Arbitration and Mediation Matters We Handle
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
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

          <div className="text-center">

            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Our Services
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
              Our Arbitration and Mediation Legal Services
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-[13px] leading-7 text-[#666666]">
              Legal assistance in commercial arbitration, mediation,
              negotiation and related court proceedings under the Arbitration
              and Conciliation Act, 1996.
            </p>

          </div>


          {/* SERVICES — 3 COLUMN */}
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
          APPROACH
      ========================================================= */}
      <section className="bg-[#0A0A0A] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">

            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Dispute Resolution Approach
              </p>

              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#F5F1E8] sm:text-4xl">
                Our Approach to Arbitration and Mediation
              </h2>

            </div>

            <div className="space-y-4 text-[13px] leading-7 text-[#AAB7BF]">

              <p>
                Dispute resolution requires careful consideration of the
                agreement, applicable procedure, evidence and objectives of
                the parties. We begin by reviewing the arbitration or
                dispute-resolution clause, the documents and the stage of the
                dispute to identify the appropriate course of action.
              </p>

              <p>
                Where settlement is realistic, we assist with negotiation and
                mediation. Where arbitration is required, we assist with
                invoking arbitration, the appointment of the tribunal,
                pleadings, evidence and hearings, and with court applications
                for interim measures under Section 9 of the Act or for the
                appointment of arbitrators under Section 11. After an award, we
                advise on enforcement under Section 36 or a challenge under
                Section 34, which is available only on limited grounds.
              </p>

              <p>
                Arbitration is not always faster or less expensive than court
                proceedings, and no award, settlement or enforcement outcome
                can be guaranteed. The Mediation Act, 2023 is being brought
                into force in stages, so the provisions that apply are checked
                for each matter. For general legal opinions, see our{" "}
                <Link href="/practice-areas/legal-advisory">legal advisory</Link>{" "}
                practice, or{" "}
                <Link href="/#contact">contact Falcon Lex Legal</Link> to
                discuss your dispute.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================================
          FAQ
      ========================================================= */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

          <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">

            {/* LEFT */}
            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                FAQs
              </p>

              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
                Frequently Asked Questions
                <br />
                About Arbitration and Mediation
              </h2>

              <p className="mt-4 max-w-sm text-[13px] leading-7 text-[#666666]">
                Answers to common questions about arbitration, mediation and
                alternative dispute resolution.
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

                  <p className="mt-3 max-w-3xl text-[13px] leading-7 text-[#666666]">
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
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Legal Consultation
              </p>

              <h2 className="mt-2 font-serif text-xl text-[#0A0A0A] sm:text-2xl">
                Discuss Your Dispute Resolution Matter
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
