import Link from "next/link";
import Footer from "@/components/Footer";
import Seo from "@/components/Seo";
import JsonLd from "@/components/JsonLd";
import { practiceAreaSchemas } from "@/lib/schema";

const SEO_TITLE = "Property Lawyer in Bangalore | Falcon Lex Legal";
const SEO_DESCRIPTION =
  "Looking for a property lawyer in Bangalore? Falcon Lex Legal assists with property title verification, due diligence, sale deeds, ownership disputes, partition and property litigation.";

export default function RealEstatePropertyLaw() {
  const matters = [
    "Property Ownership and Title Disputes",
    "Property Purchase, Sale and Transfer",
    "Property Due Diligence and Title Verification",
    "Landlord and Tenant Disputes",
    "Possession and Eviction Matters",
    "Partition and Inheritance-Related Property Disputes",
    "Property Declaration and Injunction Proceedings",
    "Property Documentation and Conveyancing",
  ];

  const services = [
    {
      number: "01",
      title: "Property Due Diligence",
      text: "Property title and document verification before a purchase, including review of title deeds, Encumbrance Certificates, Khata and revenue records, leading to a legal opinion on title.",
    },
    {
      number: "02",
      title: "Documentation & Conveyancing",
      text: "Drafting and review of sale agreements, sale deeds, gift deeds, partition deeds, lease deeds and other property transfer documents, with guidance on stamp duty and registration.",
    },
    {
      number: "03",
      title: "Property Dispute Resolution",
      text: "Legal assistance in ownership, possession, encroachment, partition, inheritance and tenancy disputes, including negotiation and settlement where possible.",
    },
    {
      number: "04",
      title: "Title & Legal Advisory",
      text: "Legal advice for buying or selling property, assessment of title concerns and guidance on the documents and steps involved in a property transaction.",
    },
    {
      number: "05",
      title: "Court Representation",
      text: "Representation before the City Civil Courts and other appropriate courts in property suits, injunction applications, eviction proceedings and related matters.",
    },
    {
      number: "06",
      title: "Property Litigation",
      text: "Suits for declaration of title, injunction, partition, specific performance of sale agreements and recovery of possession, and related appeals and revisions.",
    },
  ];

  const faqs = [
    {
      question: "How do I find a property lawyer in Bangalore?",
      answer:
        "Look for an advocate enrolled with the Karnataka State Bar Council who regularly handles property matters, understands Karnataka's registration, revenue and municipal records, and explains the documents, steps and fees clearly. For a purchase, it helps to consult a lawyer before paying an advance or signing a sale agreement. Falcon Lex Legal is a Bengaluru law firm assisting with property transactions and disputes, and you can contact the firm by phone, WhatsApp or email to schedule a consultation.",
    },
    {
      question: "Why is property title verification important before buying property?",
      answer:
        "Title verification checks whether the seller actually owns the property and has the right to sell it, and whether there are mortgages, pending cases, claims by other heirs or co-owners, or restrictions that could affect your ownership. Once the sale deed is registered, defects in title can be difficult and costly to resolve. Verification reduces this risk, but it is based on the records available and cannot guarantee that no claim will ever arise.",
    },
    {
      question: "What documents should I check before purchasing a property?",
      answer:
        "Depending on the property, these usually include the mother deed and earlier title deeds, Encumbrance Certificates, the Khata certificate and extract, property tax receipts and, for land, RTC and mutation records and any land conversion order. For buildings, the sanctioned plan, occupancy or completion certificate and other approvals are relevant, and for apartments the project's RERA registration details. The seller's identity documents, any power of attorney and, where relevant, legal heir or succession documents should also be checked.",
    },
    {
      question: "Can a lawyer verify property ownership documents?",
      answer:
        "Yes. A lawyer can examine the ownership documents and the related registration, revenue and municipal records, trace the chain of title and give a legal opinion on whether the title appears clear and marketable, highlighting any defects and the steps needed to address them. The opinion depends on the documents provided and the records available for inspection.",
    },
    {
      question: "What is an Encumbrance Certificate and why is it important?",
      answer:
        "An Encumbrance Certificate (EC) is issued by the Sub-Registrar's office and lists the registered transactions relating to a property during the period searched, such as sales, mortgages, gifts and leases. It helps identify registered charges and transfers. However, it covers only documents registered with the Sub-Registrar and does not show unregistered agreements, pending court cases or every type of claim, so it must be read together with the title deeds and other records. An EC does not by itself establish clear title.",
    },
    {
      question: "What should I do if there is a dispute over property ownership?",
      answer:
        "Collect and preserve your title deeds, revenue and tax records and any evidence of possession, and avoid taking matters into your own hands. A property dispute lawyer can assess the documents and advise on the remedies, which may include a legal notice, a suit for declaration of title, an injunction to protect possession or a suit for recovery of possession. Time limits under the Limitation Act, 1963 apply, so it is advisable to act promptly.",
    },
    {
      question: "What does a real estate litigation lawyer handle?",
      answer:
        "A real estate litigation lawyer handles court proceedings over property, such as title and ownership disputes, injunction suits, partition suits, specific performance of sale agreements, possession and eviction matters, and related appeals.",
    },
    {
      question: "Can I file a partition suit for ancestral property?",
      answer:
        "Yes. A coparcener or co-owner who wants their share separated can file a partition suit if the family cannot agree on a partition. Under Section 6 of the Hindu Succession Act, 1956, as amended in 2005, daughters are coparceners by birth with the same rights as sons, as confirmed by the Supreme Court in Vineeta Sharma v. Rakesh Sharma (2020), although partitions validly made before 20 December 2004 are generally not reopened. The court usually passes a preliminary decree declaring the shares, followed by a final decree dividing the property. The applicable rules depend on the family's personal law and the nature of the property.",
    },
    {
      question: "What legal action can be taken if a tenant refuses to vacate?",
      answer:
        "The landlord should not use force, cut off utilities or change the locks, as eviction must follow due process. Generally, the tenancy is first terminated by notice, for example under Section 106 of the Transfer of Property Act, 1882 where applicable. If the tenant still does not vacate, the landlord may file eviction proceedings before the competent court, either under the Karnataka Rent Act, 1999 where it applies, on grounds such as non-payment of rent or the landlord's bona fide requirement, or through a civil suit for possession. The appropriate route depends on the tenancy, the premises and the rental agreement.",
    },
    {
      question: "Can a property dispute be settled without going to court?",
      answer:
        "Yes. Many property disputes are resolved through negotiation, a family settlement, mediation or a Lok Adalat. A settlement that transfers or gives up rights in immovable property may need to be recorded in a properly stamped and registered document to be effective. If a suit is already pending, the court may refer the parties to mediation or another settlement process under Section 89 of the Code of Civil Procedure, 1908, and a lawful compromise can be recorded by the court.",
    },
    {
      question: "Does Falcon Lex Legal assist with property matters in Bengaluru?",
      answer:
        "Yes. Falcon Lex Legal is based in Bengaluru and assists clients with property title verification and due diligence, sale and purchase documentation, ownership, possession, partition and tenancy disputes, and property litigation before the appropriate courts. Documents can be reviewed by appointment at our office, and e-consultation is also available by prior appointment.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-[#F5F1E8]">
      <Seo title={SEO_TITLE} description={SEO_DESCRIPTION} path="/practice-areas/real-estate-property-law" />
      <JsonLd data={practiceAreaSchemas({ name: "Real Estate & Property Law", path: "/practice-areas/real-estate-property-law", description: SEO_DESCRIPTION, faqs })} />
      {/* HERO */}
      <section className="relative min-h-[520px] overflow-hidden bg-[#0A0A0A]">
        <img
          src="/real-estate.jpg"
          alt="Model house and judge's gavel in front of law books, representing property legal services in Bengaluru"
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
              Property Lawyers in Bangalore
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#D0D6D9] sm:text-lg">
              Legal assistance with property title verification, due
              diligence, sale deeds and conveyancing, and with ownership,
              possession, partition and tenancy disputes.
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
                Real Estate and Property Legal Services in Bangalore
              </h2>

              <div className="mt-7 h-px w-16 bg-[#C5A45D]" />

              <div className="mt-8">
                <p className="text-[15px] leading-8 text-[#444444]">
                  Real estate and property law covers the purchase, sale,
                  transfer and documentation of land and buildings, and the
                  resolution of disputes over title, possession, partition and
                  tenancy. Property transactions often involve substantial
                  sums and long chains of title records, so careful legal
                  review helps identify potential issues before they become
                  difficult to resolve.
                </p>

                <p className="mt-6 text-[15px] leading-8 text-[#444444]">
                  You may need a property lawyer in Bangalore before buying or
                  selling a site, house or apartment, when a sale agreement or
                  sale deed is being prepared, when family members disagree
                  over shares in inherited property, when a tenant will not
                  vacate, or when someone encroaches on or interferes with your
                  property. Falcon Lex Legal is based in Bengaluru and assists
                  buyers, sellers, landlords, tenants and families with
                  property transactions and property disputes before the
                  appropriate courts and forums.
                </p>

                <p className="mt-6 text-[15px] leading-8 text-[#444444]">
                  Property litigation in Bangalore commonly involves suits
                  for declaration of title, <Link href="/practice-areas/civil-litigation">injunction suits</Link> to protect
                  possession, partition suits, specific performance of sale
                  agreements and recovery of possession. Under Section 16 of
                  the Code of Civil Procedure, 1908, such suits are generally
                  filed in the court where the property is situated,
                  such as the City Civil Courts in Bengaluru or the courts at
                  Devanahalli, Nelamangala, Anekal and Hosakote.
                  Advocates <Link href="/advocates/kishan-shetty">Kishan Shetty S.R.</Link> and <Link href="/advocates/yashwanth-ovarsu">Yashwanth Ovarsu</Link> both include real estate and property
                  law in their practice.
                </p>
              </div>
            </div>

            {/* MATTERS */}
            <div className="rounded-2xl bg-[#0A0A0A] p-8 sm:p-10 lg:p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Practice Focus
              </p>

              <h2 className="mt-1 font-serif text-3xl leading-tight text-white sm:text-4xl">
                Property Matters We Handle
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
              Our Property Legal Services
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#666666]">
              Whether you are buying property and need title verification, or
              need a property dispute lawyer in Bangalore for a title,
              possession or land dispute, we provide legal support across
              transactions, documentation and court proceedings.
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

      {/* DUE DILIGENCE (existing black section) */}
      <section className="bg-[#0A0A0A] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Title Verification
              </p>

              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#F5F1E8] sm:text-4xl">
                Why Property Due Diligence Matters
              </h2>
            </div>

            <div className="space-y-4 text-sm leading-7 text-[#AAB7BF]">
              <p>
                Buying property in Bengaluru is a significant investment, and
                defects in title are often hard to correct once the sale deed
                is registered. Property title verification and due diligence
                help a buyer understand who owns the property, whether the
                seller has the right to sell it, and whether any claims,
                charges or restrictions are attached to it.
              </p>

              <p>
                Depending on the property, the review typically covers the
                mother deed and the chain of earlier title documents; previous
                sale, gift, partition or settlement deeds; Encumbrance
                Certificates from the Sub-Registrar&apos;s office; Khata
                certificates and extracts and property tax records; for land,
                RTC and mutation records and any conversion order under the
                Karnataka Land Revenue Act, 1964; and sanctioned plans,
                occupancy or completion certificates and other approvals.
              </p>

              <p>
                Due diligence also involves checking for existing mortgages,
                pending litigation, statutory restrictions and claims by other
                heirs or co-owners, and confirming the seller&apos;s identity
                and authority, including any power of attorney. For apartments,
                the project&apos;s RERA registration details are also reviewed;
                disputes with developers are handled by our{" "}
                <Link href="/practice-areas/rera-litigation">RERA litigation practice</Link>.
              </p>

              <p>
                No single document confirms clear and marketable title. The
                result is a legal opinion based on the documents provided and
                the records examined, and the time required depends on the
                property and the availability of records.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH — WHITE (reuses existing section classes) */}
      <section className="bg-white py-20 sm:py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A45D]">
                Legal Approach
              </p>

              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#0A0A0A] sm:text-4xl">
                Our Approach to Property Legal Matters
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-8 text-[#444444]">
              <p>
                Our approach focuses on understanding the client&apos;s
                objectives, assessing the relevant property documents and
                providing clear legal guidance suited to the transaction or
                dispute.
              </p>

              <p>
                For transactions, we review the title and records, raise
                queries on any gaps, prepare or review the sale agreement and
                sale deed, and advise on stamp duty and registration under the
                Karnataka Stamp Act, 1957 and the Registration Act, 1908.
              </p>

              <p>
                For disputes, we assess the documents and evidence of
                possession, advise on the available remedies and limitation,
                explore negotiation or settlement where appropriate, and
                represent clients in court where litigation is required. No
                title, transaction or court outcome can be guaranteed, but
                clients are kept informed at each stage.
              </p>

              <p>
                <Link href="/#contact">Contact Falcon Lex Legal</Link> to
                schedule a consultation with a property advocate in Bengaluru.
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
                About Property Law
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-[#666666]">
                Answers to common questions regarding property transactions,
                title matters, disputes and legal representation.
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
          Discuss Your Property Matter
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
