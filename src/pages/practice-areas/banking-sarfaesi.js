import Link from "next/link";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { practiceAreaSchemas } from "@/lib/schema";

const SEO_TITLE = "SARFAESI & DRT Lawyer in Bangalore | Falcon Lex Legal";
const SEO_DESCRIPTION =
  "Looking for a SARFAESI or DRT lawyer in Bangalore? Falcon Lex Legal assists with banking disputes, loan recovery, possession matters, recovery notices and DRT proceedings.";

const matters = [
  "SARFAESI Proceedings and Recovery Notices",
  "DRT Proceedings and Debt Recovery Matters",
  "Banking and Loan Disputes",
  "Possession and Enforcement Matters",
  "Challenges to Bank Recovery Actions",
  "Secured Asset and Mortgage Disputes",
  "Bank Auction and Related Disputes",
  "Banking Appeals and Legal Remedies",
];

const services = [
  {
    number: "01",
    title: "Banking Legal Consultation",
    text: "Review of loan agreements, sanction letters, account statements, security documents and any recovery notice, to explain the legal position, the stage of proceedings and the remedies available.",
  },
  {
    number: "02",
    title: "Legal Documentation",
    text: "Drafting of representations and objections to demand notices under Section 13(3A) of the SARFAESI Act, replies, applications and other documents in banking and recovery proceedings.",
  },
  {
    number: "03",
    title: "DRT & SARFAESI Representation",
    text: "Representation before the Debt Recovery Tribunal in securitisation applications under Section 17 of the SARFAESI Act and in recovery proceedings under the Recovery of Debts and Bankruptcy Act, 1993.",
  },
  {
    number: "04",
    title: "Recovery Action Challenges",
    text: "Examining whether recovery measures complied with the SARFAESI Act and the Security Interest (Enforcement) Rules, 2002, and challenging them before the appropriate forum where grounds exist.",
  },
  {
    number: "05",
    title: "Possession & Enforcement Matters",
    text: "Advice and assistance where possession of a secured asset is being taken, including in connection with proceedings under Section 14 of the SARFAESI Act, and disputes relating to secured assets.",
  },
  {
    number: "06",
    title: "Banking Appeals & Remedies",
    text: "Appeals before the Debt Recovery Appellate Tribunal under Section 18 of the SARFAESI Act or Section 20 of the RDB Act, and other remedies available in the matter.",
  },
];

const faqs = [
  {
    question: "What matters are handled by a Banking and SARFAESI lawyer?",
    answer:
      "A banking and SARFAESI lawyer advises and represents borrowers, guarantors and property owners in matters such as SARFAESI demand and possession notices, securitisation applications before the Debt Recovery Tribunal, recovery proceedings filed by banks before the DRT, disputes over secured assets and auctions, and appeals before the Debt Recovery Appellate Tribunal.",
  },
  {
    question: "What is the SARFAESI Act?",
    answer:
      "The Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002 allows banks, financial institutions and certain other secured creditors to enforce security over a borrower's assets, for example by taking possession of and selling a mortgaged property, without first approaching a court, once the loan account has been classified as a non-performing asset. The procedure is governed by the Act and the Security Interest (Enforcement) Rules, 2002. The Act does not apply in certain cases listed in Section 31, such as security interests created in agricultural land.",
  },
  {
    question: "What should I do after receiving a SARFAESI demand notice?",
    answer:
      "Do not ignore it. A demand notice under Section 13(2) of the SARFAESI Act calls upon the borrower to discharge the liability within sixty days from the date of the notice. During this period, the notice, loan account and security documents should be reviewed, and the borrower may submit a representation or objection under Section 13(3A). If the secured creditor does not accept it, the creditor must communicate its reasons within fifteen days of receiving it. A demand notice by itself generally does not give rise to an application before the DRT; that remedy arises once measures under Section 13(4) are taken.",
  },
  {
    question: "Can a borrower challenge bank possession proceedings?",
    answer:
      "In appropriate cases, yes. Any person aggrieved by measures taken under Section 13(4) of the SARFAESI Act, such as taking possession of the secured asset, may file an application before the Debt Recovery Tribunal under Section 17 within forty-five days from the date on which the measure was taken. The DRT examines whether the measures complied with the Act and the Rules and may grant interim relief, but a stay is not automatic and depends on the facts of the case.",
  },
  {
    question: "What is the role of the Debt Recovery Tribunal?",
    answer:
      "Debt Recovery Tribunals are established under the Recovery of Debts and Bankruptcy Act, 1993. They decide applications filed by banks and financial institutions for recovery of debts of the prescribed value, in which borrowers and guarantors may file their defence and counter-claims. They also hear securitisation applications under Section 17 of the SARFAESI Act against recovery measures taken by secured creditors. Under Section 34 of the SARFAESI Act, civil courts cannot entertain matters that the DRT or the Appellate Tribunal is empowered to decide.",
  },
  {
    question: "What is the difference between DRT and DRAT?",
    answer:
      "The Debt Recovery Tribunal (DRT) is the first forum for recovery applications and SARFAESI challenges. The Debt Recovery Appellate Tribunal (DRAT) hears appeals against DRT orders, under Section 18 of the SARFAESI Act and Section 20 of the RDB Act. A borrower appealing to the DRAT is generally required to make a pre-deposit; under Section 18 of the SARFAESI Act, this is fifty percent of the amount claimed by the secured creditor or determined by the DRT, whichever is less, which the DRAT may reduce to not less than twenty-five percent.",
  },
  {
    question: "Can a bank auction or sale of secured property be challenged?",
    answer:
      "Possibly. Sale of a secured asset is a measure under Section 13(4) of the SARFAESI Act, and its legality may be challenged before the DRT under Section 17, for example where the notice of sale or the procedure under the Security Interest (Enforcement) Rules, 2002 was not followed. The Rules generally require thirty days' notice to the borrower before the sale of immovable secured assets. Under Section 13(8), if the borrower tenders the dues together with costs and charges before the date of publication of the auction notice, the secured asset cannot be sold. Each case depends on its facts and timing.",
  },
  {
    question: "What documents are needed for a SARFAESI or DRT case?",
    answer:
      "Usually the loan agreement and sanction letter, security and mortgage documents, any guarantee deed, loan account statements and repayment records, all notices received from the lender, including any demand notice, possession notice and sale notice, your replies or representations, and any earlier DRT or court papers.",
  },
  {
    question: "Can a guarantor seek legal assistance in bank recovery proceedings?",
    answer:
      "Yes. Under Section 2(1)(f) of the SARFAESI Act, the term \"borrower\" includes a person who has given a guarantee or created a mortgage or pledge as security for the financial assistance, so guarantors may receive notices and may use the remedies available to borrowers. A guarantor's liability depends on the terms of the guarantee and the facts, so the guarantee and loan documents should be reviewed before taking any step.",
  },
  {
    question: "Does Falcon Lex Legal handle banking and SARFAESI matters in Bengaluru and across Karnataka?",
    answer:
      "Yes. Falcon Lex Legal is based in Bengaluru and assists borrowers, guarantors, property owners and other affected parties with banking and SARFAESI matters arising across Karnataka, including proceedings before the Debt Recovery Tribunal and the appellate forum. Consultations are available by appointment at our office, and e-consultation can also be arranged.",
  },
];

export default function BankingSarfaesi() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F1E8]">
      <Seo title={SEO_TITLE} description={SEO_DESCRIPTION} path="/practice-areas/banking-sarfaesi" />
      <JsonLd data={practiceAreaSchemas({ name: "Banking & SARFAESI Matters", path: "/practice-areas/banking-sarfaesi", description: SEO_DESCRIPTION, faqs })} />
      {/* HERO */}
      <section className="relative min-h-[520px] overflow-hidden">
        <img
          src="/banking-sarfaesi.jpg"
          alt="Banking Law and SARFAESI Act 2002 books beside a demand notice, gavel, model house and keys, representing SARFAESI and banking legal matters"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-[#0A0A0A]/20" />

        <div className="relative mx-auto flex min-h-[520px] max-w-7xl flex-col justify-end px-6 pb-12 pt-10 sm:px-10 lg:px-12 lg:pb-16">
          <Link
            href="/#practice-areas"
            className="absolute left-6 top-10 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[2px] text-[#D0D6D9] transition hover:text-[#C5A45D] sm:left-10 lg:left-12"
          >
            <span>←</span>
            All Practice Areas
          </Link>

          <div className="max-w-3xl">
            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Practice Area
            </p>

            <h1 className="mt-3 font-serif text-4xl leading-tight text-[#F5F1E8] sm:text-5xl lg:text-6xl">
              Banking and SARFAESI Lawyers in Bangalore
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#D0D6D9] sm:text-base">
              Legal assistance for borrowers, guarantors and property owners in
              SARFAESI proceedings, DRT matters, loan recovery disputes and
              possession and enforcement actions.
            </p>
          </div>
        </div>
      </section>

      {/* OVERVIEW + MATTERS */}
      <section className="bg-white text-[#0A0A0A]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Overview
            </p>

            <h2 className="mt-3 max-w-xl font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
              SARFAESI and Banking Dispute Lawyers in Bengaluru
            </h2>

            <div className="mt-5 max-w-2xl space-y-4 text-sm leading-7 text-[#666666]">
              <p>
                Banking and SARFAESI matters often involve complex loan
                documentation, secured assets, recovery notices and strict
                statutory timelines. Falcon Lex Legal is a Bengaluru law firm
                assisting borrowers, guarantors, property owners and other
                affected parties with banking disputes and SARFAESI
                proceedings before the appropriate forums.
              </p>

              <p>
                You may need a SARFAESI lawyer in Bangalore if you have
                received a demand notice or possession notice from a bank, if
                your property has been listed for auction, or if a bank has
                filed a recovery application against you before the Debt
                Recovery Tribunal. As DRT and banking advocates in Bangalore,
                we help clients understand notices, recovery actions and the
                legal remedies available at each stage.
              </p>

              <p>
                Each matter is assessed on the basis of the loan documents,
                account records, security documents, notices, correspondence
                and the specific circumstances involved. Advocates <Link href="/advocates/kishan-shetty">Kishan Shetty S.R.</Link> and{" "}
                <Link href="/advocates/yashwanth-ovarsu">Yashwanth Ovarsu</Link> both include banking and recovery matters in their
                practice.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#0A0A0A] p-7 sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Matters Covered
            </p>

            <h2 className="mt-3 font-serif text-2xl text-[#F5F1E8]">
              Banking and SARFAESI Matters We Handle
            </h2>

            <div className="my-6 h-px bg-[#C5A45D]/30" />

            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {matters.map((matter) => (
                <div
                  key={matter}
                  className="group flex items-start gap-3"
                >
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A45D]" />

                  <h3 className="text-sm leading-6 text-[#B8BEC2] transition group-hover:text-[#C5A45D]">
                    {matter}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white text-[#0A0A0A]">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16">
          <div className="text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Our Services
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
              Our Banking and SARFAESI Legal Services
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#666666]">
              Legal assistance for borrowers and property owners facing bank
              recovery notices, SARFAESI action or DRT proceedings, from the
              first review of a notice to appeals.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="group border border-[#D8D4CB] p-6 transition duration-300 hover:border-[#C5A45D]"
              >
                <span className="text-sm font-semibold tracking-[2px] text-[#C5A45D]">
                  {service.number}
                </span>

                <h3 className="mt-5 font-serif text-xl text-[#0A0A0A]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#666666]">
                  {service.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="bg-[#0A0A0A] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Banking &amp; SARFAESI Approach
              </p>

              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#F5F1E8] sm:text-4xl">
                Our Approach to Banking and Recovery Matters
              </h2>
            </div>

            <div className="space-y-4 text-sm leading-7 text-[#AAB7BF]">
              <p>
                Banking and recovery proceedings can involve detailed loan
                records, security documents, notices and procedural
                requirements. Our approach generally involves the following
                stages.
              </p>

              <p>
                1. Identifying the stage: whether the matter is at the demand
                notice, possession, auction or DRT recovery stage, since the
                available remedies differ at each stage.
              </p>

              <p>
                2. Reviewing the records: examining the loan and security
                documents, account statements and the notices served, to check
                compliance with the Act and the Rules.
              </p>

              <p>
                3. Responding: preparing a representation under Section
                13(3A), a securitisation application under Section 17 once
                measures under Section 13(4) have been taken, or a defence in
                DRT recovery proceedings, as the matter requires.
              </p>

              <p>
                4. Appeals and further remedies: advising on DRT orders and
                pursuing appeals before the appellate tribunal where
                appropriate, while keeping the client informed throughout the
                process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BORROWERS — WHITE (reuses this page's existing section classes) */}
      <section className="bg-white text-[#0A0A0A]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12 lg:py-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Borrowers &amp; Guarantors
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
              Legal Assistance for Borrowers and Affected Property Owners
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-7 text-[#666666]">
            <p>
              The SARFAESI Act allows secured creditors to enforce security
              without first going to court, so a borrower&apos;s opportunities
              to respond are tied to specific stages. After a demand notice
              under Section 13(2), the borrower may raise a representation or
              objection under Section 13(3A). An application before the Debt
              Recovery Tribunal under Section 17 becomes available once
              measures under Section 13(4), such as taking possession, have
              been taken, and is to be filed within forty-five days from the
              date of that measure.
            </p>

            <p>
              Not every bank recovery action is taken under SARFAESI, and not
              every mortgaged property is covered by it. Section 31 excludes
              certain cases, such as security interests in agricultural land,
              and banks may also seek recovery through an application before
              the DRT under the Recovery of Debts and Bankruptcy Act, 1993.
              Guarantors and persons who have mortgaged their property as
              security are treated as borrowers under the Act, and Section 17
              is available to any person aggrieved by the measures taken.
            </p>

            <p>
              Where the dispute concerns title to property rather than the
              loan, our{" "}
              <Link href="/practice-areas/real-estate-property-law">real estate and property law</Link>{" "}
              practice may assist. Ordinary civil suits are handled by our{" "}
              <Link href="/practice-areas/civil-litigation">civil litigation</Link>{" "}
              practice, business payment disputes by{" "}
              <Link href="/practice-areas/commercial-litigation">commercial litigation</Link>,
              and general preventive advice by our{" "}
              <Link href="/practice-areas/legal-advisory">legal advisory</Link>{" "}
              practice.
            </p>

            <p>
              No stay of possession or auction can be guaranteed; relief
              depends on the facts and the tribunal&apos;s assessment.{" "}
              <Link href="/#contact">Contact Falcon Lex Legal</Link> to discuss
              your matter with a SARFAESI advocate in Bangalore.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white text-[#0A0A0A]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12 lg:py-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              FAQs
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
              Frequently Asked Questions on Banking and SARFAESI
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#666666]">
              Answers to common questions about banking disputes, recovery
              proceedings and SARFAESI matters.
            </p>
          </div>

          <div className="divide-y divide-[#D8D4CB] border-y border-[#D8D4CB]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                  <span className="font-serif text-lg text-[#0A0A0A]">
                    {faq.question}
                  </span>

                  <span className="relative flex h-6 w-6 shrink-0 items-center justify-center text-[#C5A45D]">
                    <span className="absolute h-px w-3 bg-current" />
                    <span className="absolute h-3 w-px bg-current transition-transform duration-300 group-open:rotate-90" />
                  </span>
                </summary>

                <p className="mt-4 pr-10 text-sm leading-7 text-[#666666]">
                  {faq.answer}
                </p>
              </details>
            ))}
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
                Discuss Your Banking Matter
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
