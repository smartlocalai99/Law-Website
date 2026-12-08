import Link from "next/link";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { practiceAreaSchemas } from "@/lib/schema";

const SEO_TITLE = "Family Lawyer in Bangalore | Divorce & Matrimonial Law – Falcon Lex Legal";
const SEO_DESCRIPTION =
  "Looking for a family lawyer in Bangalore? Falcon Lex Legal assists with divorce, child custody, maintenance, alimony, domestic violence matters and family settlements.";

const matters = [
  "Divorce and Matrimonial Disputes",
  "Mutual Consent Divorce",
  "Child Custody and Visitation",
  "Maintenance and Financial Support",
  "Alimony and Matrimonial Financial Disputes",
  "Domestic Violence-Related Legal Matters",
  "Family Property Disputes and Settlements",
  "Matrimonial Appeals and Related Proceedings",
];

const services = [
  {
    number: "01",
    title: "Matrimonial Legal Consultation",
    text: "Confidential assessment of the circumstances and documents, identifying the personal law that applies and explaining the options, including settlement, mutual consent divorce or contested proceedings.",
  },
  {
    number: "02",
    title: "Petitions & Documentation",
    text: "Preparation and filing of contested and mutual consent divorce petitions, maintenance and custody applications, replies, affidavits of assets and liabilities, and settlement documents.",
  },
  {
    number: "03",
    title: "Court Representation",
    text: "Representation in divorce and matrimonial proceedings before the Family Courts in Bengaluru and other appropriate courts, including hearings, evidence and legal arguments.",
  },
  {
    number: "04",
    title: "Custody & Financial Relief",
    text: "Applications for child custody and visitation, interim maintenance, permanent alimony and maintenance under Section 144 of the BNSS, with the child's welfare kept central in custody matters.",
  },
  {
    number: "05",
    title: "Settlement & Mediation",
    text: "Negotiation, mediation and family settlements on alimony, custody and jointly held property, where a resolution may be reached without prolonged litigation.",
  },
  {
    number: "06",
    title: "Appeals & Further Remedies",
    text: "Matrimonial appeals before the High Court, including under Section 19 of the Family Courts Act, 1984, and other proceedings arising from family-law matters.",
  },
];

const faqs = [
  {
    question: "What matters are handled by a family lawyer?",
    answer:
      "A family lawyer advises and represents clients in divorce, both contested and by mutual consent, child custody and visitation, maintenance and alimony, domestic violence proceedings, family settlements, disputes over jointly held family property and appeals arising from these matters. In Bengaluru, most matrimonial cases are heard by the Family Courts, while applications under the Domestic Violence Act are generally filed before a Magistrate.",
  },
  {
    question: "What is the difference between contested divorce and mutual consent divorce?",
    answer:
      "A contested divorce is filed by one spouse on a ground recognised by the applicable personal law, and the ground must be proved with evidence. A mutual consent divorce is filed jointly by spouses who have lived separately for the required period and have agreed to end the marriage, for example under Section 13B of the Hindu Marriage Act, 1955 or Section 28 of the Special Marriage Act, 1954. Mutual consent divorce is not automatic: the court must be satisfied that the legal conditions are met and that consent continues until the decree. Timelines vary from case to case.",
  },
  {
    question: "What are the grounds for a contested divorce?",
    answer:
      "Under Section 13(1) of the Hindu Marriage Act, 1955, grounds include adultery, cruelty, desertion for a continuous period of at least two years, conversion to another religion, certain forms of mental disorder, communicable venereal disease, renunciation of the world, and not being heard of as alive for seven years. A wife has certain additional grounds under Section 13(2). Other personal laws have their own grounds, and each case depends on its facts and evidence.",
  },
  {
    question: "How do I file for divorce in Bangalore?",
    answer:
      "A divorce petition is filed before the Family Court with jurisdiction. Under Section 19 of the Hindu Marriage Act, 1955, this is generally where the marriage was solemnised, where the respondent resides, where the spouses last lived together or, for a wife, where she resides when filing. Other personal laws have their own rules. A contested divorce is filed on the grounds recognised by the applicable law, while a mutual consent divorce is filed jointly by both spouses. The right route depends on the facts and the personal law that applies.",
  },
  {
    question: "What happens at the first and second motion in a mutual divorce?",
    answer:
      "At the first motion, both spouses file a joint petition for divorce by mutual consent and the court records their statements. Under Section 13B of the Hindu Marriage Act, the second motion is ordinarily made not earlier than six months and not later than eighteen months after the petition is filed, when both spouses confirm that they still consent. In Amardeep Singh v. Harveen Kaur (2017), the Supreme Court held that the six-month period may be waived by the court in appropriate cases. If the court is satisfied, it passes a decree of divorce.",
  },
  {
    question: "Can a spouse withdraw consent in a mutual divorce?",
    answer:
      "Yes. In Sureshta Devi v. Om Prakash (1991), the Supreme Court held that mutual consent must continue until the decree is passed, so either spouse may withdraw consent before the final decree. If consent is withdrawn, the mutual consent petition cannot proceed, although other remedies under the applicable law may remain available.",
  },
  {
    question: "Can a mutual divorce be filed if one spouse lives abroad?",
    answer:
      "A mutual consent petition can be filed even if one spouse lives outside India, provided the court has jurisdiction. In Amardeep Singh v. Harveen Kaur (2017), the Supreme Court recognised that video conferencing may be used in mutual consent divorce proceedings. Whether a court permits appearance by video conferencing depends on the court and the facts of the case.",
  },
  {
    question: "What documents are required to file for divorce?",
    answer:
      "Commonly, proof of marriage such as the marriage certificate, wedding invitation or photographs; identity and address proof of both spouses; details of the period of separation; and, where financial claims are involved, details of income and assets. In maintenance matters, courts require an affidavit disclosing assets and liabilities, following the Supreme Court's decision in Rajnesh v. Neha (2020). For a mutual consent divorce, the agreed terms on alimony, child custody and property are also needed. Requirements can vary between courts.",
  },
  {
    question: "How are child custody and visitation matters decided?",
    answer:
      "Custody and visitation are decided on the facts of each case, with the welfare and best interests of the child as the paramount consideration; custody is not automatically given to either parent. The court may consider the child's age, the child's wishes where the child is old enough, education, health and each parent's circumstances. Where one parent has custody, the other parent is usually granted visitation. Relevant provisions include Section 26 of the Hindu Marriage Act, 1955, the Hindu Minority and Guardianship Act, 1956 and the Guardians and Wards Act, 1890. In a mutual consent divorce, the parents' agreed terms are examined with the child's welfare in view.",
  },
  {
    question: "Who usually gets custody of a young child?",
    answer:
      "For Hindus, the proviso to Section 6(a) of the Hindu Minority and Guardianship Act, 1956 provides that custody of a child below five years of age shall ordinarily be with the mother. This is not absolute, because the welfare of the child is the paramount consideration. Different laws may apply depending on the religion of the parties.",
  },
  {
    question: "Can maintenance be claimed during divorce proceedings?",
    answer:
      "Yes, where the applicable law and circumstances allow. Under Section 24 of the Hindu Marriage Act, 1955, a spouse without sufficient independent income may claim interim maintenance and litigation expenses while the case is pending, and similar provisions exist under other laws, such as Section 36 of the Special Marriage Act, 1954. Maintenance may also be claimed under Section 144 of the Bharatiya Nagarik Suraksha Sanhita, 2023 (formerly Section 125 CrPC) or under the Domestic Violence Act. Maintenance is not automatic; the court considers the income, means and needs of both parties.",
  },
  {
    question: "What is the difference between maintenance and alimony?",
    answer:
      "Interim maintenance is paid while proceedings are pending. Maintenance more generally refers to periodic financial support, which may also be claimed independently of a divorce, for example under Section 144 of the BNSS. Permanent alimony is the amount fixed by the court at the time of or after the decree, under provisions such as Section 25 of the Hindu Marriage Act, and may be a lump sum or periodic payment. Amounts depend on the income, assets and circumstances of both parties, and courts adjust overlapping awards made in different proceedings.",
  },
  {
    question: "Can a husband claim maintenance or alimony?",
    answer:
      "Sections 24 and 25 of the Hindu Marriage Act, 1955 allow either spouse to seek interim maintenance and permanent alimony, and High Courts have described these provisions as gender-neutral. Maintenance under Section 144 of the Bharatiya Nagarik Suraksha Sanhita, 2023 is available to a wife, children and parents. Any claim depends on the income, means and circumstances of both spouses.",
  },
  {
    question: "Can a mutual divorce be filed with or without alimony?",
    answer:
      "Yes. In a mutual divorce settlement, the spouses may agree on a one-time alimony amount, periodic payments, or that no alimony will be claimed. The court considers whether the settlement terms, including alimony, are agreed freely before granting the divorce.",
  },
  {
    question: "Can domestic violence-related matters be brought before a court?",
    answer:
      "Yes. Under Section 12 of the Protection of Women from Domestic Violence Act, 2005, a woman in a domestic relationship may apply to a Magistrate for civil reliefs such as protection orders, residence orders, monetary relief, custody orders and compensation, and these reliefs may also be sought in other pending family or civil proceedings. These remedies are separate from criminal proceedings. Cruelty by a husband or his relatives is an offence under Sections 85 and 86 of the Bharatiya Nyaya Sanhita, 2023, which replaced Section 498A of the IPC for offences committed on or after 1 July 2024; earlier offences continue to be governed by the IPC. Allegations are decided by the court on the evidence.",
  },
  {
    question: "Can family disputes be resolved through mediation or settlement?",
    answer:
      "Often, yes. Under the Family Courts Act, 1984, Family Courts are required to make efforts to assist the parties in reaching a settlement, and matters such as custody, maintenance and divorce terms are frequently referred to mediation. A settlement may then form the basis of a mutual consent divorce or a compromise recorded by the court. Mediation is not suitable or required in every case, for example where there are safety concerns, and the court process continues if a settlement is not reached.",
  },
  {
    question: "What documents are required for a family-law consultation?",
    answer:
      "Bring any documents relevant to the matter: proof of marriage, identity documents, any petition, notice or court order already received, documents on income, assets and expenses, the children's school and medical records where custody is in issue, and any communications or records relating to the dispute. A short note of key dates and events is also helpful.",
  },
  {
    question: "Does Falcon Lex Legal handle family and matrimonial matters in Bengaluru and across Karnataka?",
    answer:
      "Yes. Falcon Lex Legal is based in Bengaluru and assists clients with divorce, mutual consent divorce, custody, maintenance, alimony, domestic violence matters and family settlements before the Family Courts in Bengaluru and other appropriate courts in Karnataka. Our office is at Plazzo Retail Mall, Commercial Street, Bengaluru 560001. Consultations are confidential and available by appointment, and e-consultation can also be arranged.",
  },
];

export default function FamilyMatrimonialLaw() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F1E8]">
      <Seo title={SEO_TITLE} description={SEO_DESCRIPTION} path="/practice-areas/family-matrimonial-law" />
      <JsonLd data={practiceAreaSchemas({ name: "Family & Matrimonial Law", path: "/practice-areas/family-matrimonial-law", description: SEO_DESCRIPTION, faqs })} />

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative min-h-[520px] overflow-hidden">

        <img
          src="/family-matrimonial.jpg"
          alt="Wooden family figures, model house and wedding rings beside law books, representing family and matrimonial law services in Bengaluru"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-[#0A0A0A]/20" />

        <div className="relative z-10 mx-auto flex min-h-[520px] max-w-7xl flex-col justify-end px-6 pb-12 pt-10 sm:px-10 lg:px-12 lg:pb-16">

          <Link
            href="/#practice-areas"
            className="absolute left-6 top-10 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[2px] text-[#D0D6D9] transition hover:text-[#C5A45D] sm:left-10 lg:left-12"
          >
            ← All Practice Areas
          </Link>

          <div className="max-w-3xl">

            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Practice Area
            </p>

            <h1 className="mt-3 font-serif text-4xl leading-tight text-[#F5F1E8] sm:text-5xl lg:text-6xl">
              Family and Matrimonial Lawyers in Bangalore
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#D0D6D9] sm:text-base">
              Sensitive and practical legal assistance in divorce, mutual
              consent divorce, child custody, maintenance, alimony, domestic
              violence matters and family settlements.
            </p>

          </div>
        </div>
      </section>


      {/* =========================================================
          OVERVIEW + MATTERS
      ========================================================= */}
      <section className="bg-white text-[#0A0A0A]">

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-16">

          {/* OVERVIEW */}
          <div>

            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Overview
            </p>

            <h2 className="mt-3 max-w-xl font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
              Family and Matrimonial Legal Assistance in Bengaluru
            </h2>

            <div className="mt-5 max-w-2xl space-y-4 text-sm leading-7 text-[#666666]">

              <p>
                Family and matrimonial disputes can involve sensitive
                personal, financial and legal issues that require careful
                handling and clear legal advice. The law that applies depends
                on the parties and the marriage, for example the Hindu
                Marriage Act, 1955, the Special Marriage Act, 1954 or another
                personal law.
              </p>

              <p>
                You may need a family lawyer in Bangalore when considering
                separation or divorce, when there are questions about the
                custody of children, maintenance or alimony, when facing
                domestic violence, or when family members disagree over
                jointly held property. Falcon Lex Legal is a Bengaluru law
                firm assisting individuals and families with matrimonial and
                family matters before the Family Courts in Bengaluru and other
                appropriate courts and forums, including the courts at
                Devanahalli, Nelamangala, Anekal and Hosakote where they have
                jurisdiction.
              </p>

              <p>
                As divorce lawyers and advocates in Bangalore, we assist with
                filing for divorce, whether as a contested petition on the
                grounds recognised by law or as a mutual consent divorce filed
                jointly by both spouses. We also advise on the related
                questions that usually come with a divorce, such as
                maintenance, alimony, child custody and the division of
                jointly held property.
              </p>

              <p>
                Every matter is approached with attention to the individual
                circumstances, relevant documents and the long-term interests
                of the client and family. Our office is on Commercial Street
                in central Bengaluru, and consultations are by appointment.
              </p>

              <p>
                Advocates <Link href="/advocates/kishan-shetty">Kishan Shetty S.R.</Link> and <Link href="/advocates/yashwanth-ovarsu">Yashwanth Ovarsu</Link> both include family and matrimonial
                law in their practice. Where a criminal complaint arises from
                a matrimonial dispute, our <Link href="/practice-areas/criminal-litigation">criminal litigation</Link> practice
                assists with bail and FIR quashing petitions, and disputes
                over jointly held property may also involve{" "}
                <Link href="/practice-areas/real-estate-property-law">property litigation</Link>.
              </p>

            </div>

          </div>


          {/* MATTERS COVERED */}
          <div className="rounded-2xl bg-[#0A0A0A] p-7 sm:p-8">

            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Matters Covered
            </p>

            <h2 className="mt-3 font-serif text-2xl text-[#F5F1E8]">
              Family and Matrimonial Matters We Handle
            </h2>

            <div className="my-6 h-px w-16 bg-[#C5A45D]" />

            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">

              {matters.map((matter) => (
                <div
                  key={matter}
                  className="group flex items-start gap-3"
                >

                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A45D]" />

                  <h3 className="text-sm leading-6 text-[#D0D6D9] transition-colors duration-200 group-hover:text-[#C5A45D]">
                    {matter}
                  </h3>

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          OUR SERVICES
      ========================================================= */}
      <section className="bg-white text-[#0A0A0A]">

        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-12 lg:py-16">

          <div className="text-center">

            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Our Services
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
              Our Family and Matrimonial Legal Services
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#666666]">
              Confidential legal assistance from family and matrimonial
              advocates in Bangalore, from filing for divorce and resolving
              custody and maintenance questions to settlements and appeals.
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

                <h3 className="mt-5 font-serif text-xl leading-tight text-[#0A0A0A] transition-colors duration-300 group-hover:text-[#C5A45D]">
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


      {/* =========================================================
          LEGAL APPROACH
      ========================================================= */}
      <section className="bg-[#0A0A0A] py-10 sm:py-12">

        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">

            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Family Law Approach
              </p>

              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#F5F1E8] sm:text-4xl">
                Our Approach to Family and Matrimonial Matters
              </h2>

            </div>


            <div className="space-y-4 text-sm leading-7 text-[#AAB7BF]">

              <p>
                Every family matter is different, and the right course
                depends on the applicable law, the circumstances and the
                client&apos;s priorities, particularly where children are
                involved. Our approach generally involves the following
                stages.
              </p>

              <p>
                1. Consultation: understanding the circumstances
                confidentially, identifying the applicable personal law and
                the relevant documents, and explaining the available options.
              </p>

              <p>
                2. Immediate needs: where required, applying for interim
                maintenance, interim custody or visitation, or protection
                under the Domestic Violence Act.
              </p>

              <p>
                3. Settlement where possible: in a mutual consent divorce, the
                settlement usually records the agreed terms on alimony, which
                may be a one-time or periodic payment or none, child custody
                and visitation, and jointly held property. The court keeps
                the welfare of any child in view.
              </p>

              <p>
                4. Court proceedings and appeals: where a settlement is not
                possible, representing the client in contested proceedings
                before the Family Court and in any appeal.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =========================================================
          CONFIDENTIAL GUIDANCE — WHITE (reuses this page's existing section classes)
      ========================================================= */}
      <section className="bg-white text-[#0A0A0A]">

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12 lg:py-16">

          <div>

            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              Confidential Consultations
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
              Confidential Legal Guidance and Representation
            </h2>

          </div>

          <div className="space-y-4 text-sm leading-7 text-[#666666]">

            <p>
              Family matters often involve private and sensitive information.
              Consultations are confidential, and we explain the legal
              position calmly and clearly so that clients can make informed
              decisions about their family, children and finances.
            </p>

            <p>
              Where domestic violence is involved, the Protection of Women
              from Domestic Violence Act, 2005 provides civil remedies such as
              protection, residence and monetary orders, which are separate
              from any criminal case. Where the parties wish to settle, family{" "}
              <Link href="/practice-areas/arbitration-mediation">mediation</Link>{" "}
              may help. Ordinary civil suits are handled by our{" "}
              <Link href="/practice-areas/civil-litigation">civil litigation</Link>{" "}
              practice, and general preventive advice by our{" "}
              <Link href="/practice-areas/legal-advisory">legal advisory</Link>{" "}
              practice.
            </p>

            <p>
              No outcome can be guaranteed in family proceedings, and
              allegations made in a case are decided by the court on the
              evidence.{" "}
              <Link href="/#contact">Contact Falcon Lex Legal</Link> to arrange
              a confidential consultation with a family advocate in Bangalore.
            </p>

          </div>

        </div>

      </section>


      {/* =========================================================
          FAQ
      ========================================================= */}
      <section className="bg-white text-[#0A0A0A]">

        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12 lg:py-16">

          {/* LEFT */}
          <div>

            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
              FAQs
            </p>

            <h2 className="mt-3 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
              Frequently Asked Questions on Family and Matrimonial Law
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-[#666666]">
              Answers to common questions about filing for divorce, mutual
              consent divorce, custody, maintenance, alimony and other family
              law matters.
            </p>

          </div>


          {/* RIGHT */}
          <div className="divide-y divide-[#D8D4CB] border-y border-[#D8D4CB]">

            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group py-5"
              >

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


      {/* =========================================================
          CONTACT
      ========================================================= */}
      <section className="bg-white text-[#0A0A0A]">

        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12">

          <div className="flex flex-col gap-5 border-t border-[#D8D4CB] pt-7 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Legal Consultation
              </p>

              <h2 className="mt-2 font-serif text-2xl text-[#0A0A0A] sm:text-3xl">
                Discuss Your Divorce or Matrimonial Matter
              </h2>

              <p className="mt-2 text-sm text-[#666666]">
                Speak with our team by appointment or meet us at our office.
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


      {/* =========================================================
          FOOTER
      ========================================================= */}
      <Footer />

    </main>
  );
}
