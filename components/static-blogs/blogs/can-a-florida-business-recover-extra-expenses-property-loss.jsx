import Image from "next/image";
import Link from "next/link";
import GetAllPostData from "@/lib/GetAllPostData";
import SectionLayout from "@/components/shared/SectionLayout";
import PageHeroSection from "@/components/shared/PageHeroSection";

export const BUSINESS_BLOG_SLUG =
  "can-a-florida-business-recover-extra-expenses-property-loss";

const TITLE =
  "Can a Florida Business Recover Extra Expenses After a Covered Property Loss?";

const META_TITLE = "Florida Business Extra Expense Claims After Property Loss";

const META_DESCRIPTION =
  "Learn whether a Florida business can recover extra expenses like temporary relocation, equipment rental, and additional operating costs after a covered property loss.";

const PUBLISH_DATE = "November 29, 2026";
const UPDATED_DATE = "November 29, 2026";

const FEATURED_IMAGE =
  "/assets/static-blog/can-a-florida-business-recover-extra-expenses-property-loss.webp";

export const businessBlogMetadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: {
    canonical: `https://www.melamedlawpllc.com/blog/${BUSINESS_BLOG_SLUG}`,
  },
  openGraph: {
    title: TITLE,
    description: META_DESCRIPTION,
    url: `https://www.melamedlawpllc.com/blog/${BUSINESS_BLOG_SLUG}`,
    type: "article",
    site_name: "melamedlawpllc.com",
    images: [
      {
        url: FEATURED_IMAGE,
        width: 1200,
        height: 630,
        alt: "Calculator, business expenses checklist, model storefront, and insurance shield on a desk beneath a water-damaged leaking ceiling.",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: TITLE,
      description: META_DESCRIPTION,
      image: `https://www.melamedlawpllc.com${FEATURED_IMAGE}`,
      author: {
        "@type": "Person",
        name: "Aaron D. Melamed, Esq.",
      },
      publisher: {
        "@type": "Organization",
        name: "Melamed Law PLLC",
        url: "https://www.melamedlawpllc.com",
      },
      datePublished: "2026-11-29",
      dateModified: "2026-11-29",
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `https://www.melamedlawpllc.com/blog/${BUSINESS_BLOG_SLUG}`,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does Extra Expense apply if my business closes completely?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sometimes. Business Income carries most of a full shutdown, but relocation or shutdown costs that reduce the loss can still qualify.",
          },
        },
        {
          "@type": "Question",
          name: "Is flood damage covered?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Usually not under a commercial property policy. Flood typically needs its own coverage, so document the cause of loss early.",
          },
        },
        {
          "@type": "Question",
          name: "What if the carrier calls a cost “normal operations”?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Show prior-year records proving the cost didn’t exist before the loss. That usually settles it.",
          },
        },
        {
          "@type": "Question",
          name: "Does coverage continue after the building is rebuilt?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Generally no. It ends with the period of restoration unless an extended period endorsement applies.",
          },
        },
        {
          "@type": "Question",
          name: "How long do I have to dispute an underpayment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Policy and Florida deadlines are short and strict. Call before you sign anything.",
          },
        },
      ],
    },
  ],
};

const statsCards = [
  {
    value: "Day 0",
    label: "Extra Expense usually starts at the loss. Business Income often waits 72 hours.",
  },
  {
    value: "Nov 30",
    label: "Florida hurricane season ends but vendor backlogs linger.",
  },
  {
    value: "60 days",
    label: "A common window to return a sworn proof of loss once the carrier asks.",
  },
];

const coverageTableRows = [
  ["Pays for", "Lost net income and continuing expenses", "Added costs to keep operating"],
  ["Typical start", "Often after a 72 hour wait", "Usually immediately"],
  ["Best proof", "Financials and tax returns", "Invoices, quotes, cost comparisons"],
  ["Usual fight", "How long the shutdown lasted", "Whether each cost was necessary"],
];

const timelineSteps = [
  "Loss happens and gets reported",
  "Cost log starts on day one",
  "Policy and endorsements get read in full",
  "Proof of loss goes in with an itemized schedule",
  "Adjuster reviews, sometimes with a forensic accountant",
  "First offer arrives",
  "Accept, or dispute through negotiation, appraisal or suit",
];

const recoveryRows = [
  { label: "Accept the first offer", range: "40 to 65%", width: "52%" },
  { label: "Negotiate alone", range: "55 to 80%", width: "67%" },
  { label: "Represented by counsel", range: "80 to 100%", width: "90%" },
];

const leverageTableRows = [
  ["Leverage", "None", "Limited", "Policy and bad faith"],
  ["Evidence", "As sent", "Uneven", "Built to survive audit"],
  ["Underpayment risk", "High", "Medium", "Lower"],
];

const beforePoints = [
  "Offer accepted as sent",
  "Rental and relocation trimmed as “unnecessary”",
  "Costs lumped into one line",
  "Restoration period shortened by the adjuster",
];

const afterPoints = [
  "Every cost tied to an invoice and a reason",
  "Necessity objections answered in writing",
  "Separate Extra Expense schedule",
  "Restoration period backed by contractor records",
];

const faqs = [
  {
    q: "Does Extra Expense apply if my business closes completely?",
    a: "Sometimes. Business Income carries most of a full shutdown, but relocation or shutdown costs that reduce the loss can still qualify.",
  },
  {
    q: "Is flood damage covered?",
    a: "Usually not under a commercial property policy. Flood typically needs its own coverage, so document the cause of loss early.",
  },
  {
    q: "What if the carrier calls a cost “normal operations”?",
    a: "Show prior-year records proving the cost didn’t exist before the loss. That usually settles it.",
  },
  {
    q: "Does coverage continue after the building is rebuilt?",
    a: "Generally no. It ends with the period of restoration unless an extended period endorsement applies.",
  },
  {
    q: "How long do I have to dispute an underpayment?",
    a: "Policy and Florida deadlines are short and strict. Call before you sign anything.",
  },
];

const H2 = ({ children }) => (
  <h2 className="mt-10 mb-4 text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
    {children}
  </h2>
);

const P = ({ children, className = "" }) => (
  <p
    className={`text-[17px] leading-relaxed text-gray-700 text-left mb-4 ${className}`}
  >
    {children}
  </p>
);

const Quote = ({ children, author }) => (
  <blockquote className="my-8 border-l-4 border-secondary bg-orange-50 rounded-r-lg px-6 py-5">
    <p className="text-lg italic leading-relaxed text-[#1B2639] text-left">
      {children}
    </p>
    {author ? (
      <footer className="mt-3 text-sm font-semibold text-gray-600 text-left">
        &mdash; {author}
      </footer>
    ) : null}
  </blockquote>
);

const SidebarCard = ({ href, image, alt, title, date }) => (
  <Link
    href={href}
    className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
  >
    <Image
      width={120}
      height={120}
      src={image}
      alt={alt}
      className="w-[90px] h-[70px] object-cover rounded-md shrink-0"
    />
    <div>
      <div className="text-[15px] font-bold text-black text-left line-clamp-2">
        {title}
      </div>
      {date ? (
        <div className="text-xs text-gray-500 mt-1 text-left">{date}</div>
      ) : null}
    </div>
  </Link>
);

const BusinessExtraExpenseBlog = async () => {
  let recentPosts = [];
  try {
    const blogPostData = await GetAllPostData();
    recentPosts = (blogPostData?.data || [])
      ?.filter((post) => post.published === true)
      ?.slice(0, 3);
  } catch (error) {
    recentPosts = [];
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeroSection
        image="/assets/shared/blogs.jpg"
        title={TITLE}
        description={META_DESCRIPTION}
      />
      <SectionLayout bg="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Article content */}
          <article className="lg:col-span-2">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3">
              <span className="text-sm font-semibold uppercase tracking-wide text-secondary">
                Property Damage
              </span>
              <span className="text-sm text-gray-500">
                Published: {PUBLISH_DATE}
              </span>
              <span className="text-sm text-gray-500">
                Updated: {UPDATED_DATE}
              </span>
            </div>

            <h1 className="text-3xl md:text-[40px] font-bold leading-tight text-[#1B2639] text-left mb-6">
              {TITLE}
            </h1>

            <figure className="mb-8">
              <Image
                width={1200}
                height={675}
                src={FEATURED_IMAGE}
                alt="Calculator, business expenses checklist, model storefront, and insurance shield on a desk beneath a water-damaged leaking ceiling."
                title="Can a Florida Business Recover Extra Expenses After a Covered Property Loss?"
                className="w-full h-auto rounded-lg"
                priority
              />
              <figcaption className="mt-2 text-sm text-gray-500 text-left italic">
                Understand commercial property insurance extra expense coverage
                for Florida businesses after a covered loss.
              </figcaption>
            </figure>

            <P>
              Yes. These important emergency funds can be recovered by Florida
              businesses with the proper commercial property coverage,
              including the coverage of Extra Expense. Such funds enable
              businesses to afford to pay for critical temporary solutions to
              get back to operation after a loss, such as rent of a replacement
              space and very fast shipping of equipment.
            </P>

            <div className="my-8 bg-[#EEF3FB] border-l-4 border-primary rounded-r-lg px-6 py-5">
              <h2 className="text-xl md:text-2xl font-bold text-[#1B2639] text-left mb-3">
                Key Takeaways
              </h2>
              <ul className="space-y-2">
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    Extra Expense pays above-normal operating costs and sits
                    apart from lost income.
                  </span>
                </li>
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    It generally starts at the moment of loss, with no waiting
                    period.
                  </span>
                </li>
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    Claims shrink where records are thin and the word
                    &quot;necessary&quot; goes unanswered.
                  </span>
                </li>
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    Melamed Law PLLC rebuilds the claim around policy wording
                    and proof, then pushes the carrier.
                  </span>
                </li>
              </ul>
            </div>

            <H2>What Does Extra Expense Coverage Pay For?</H2>
            <P>
              Consider it as the price of not closing. A Broward restaurant
              loses its kitchen to a fire. Business Income coverage replaces
              the sales it can&apos;t make. Extra Expense pays for the
              commissary rental, the refrigerated trailer, the staff hours
              spent moving everything twice. None of it was budgeted.
            </P>
            <P>
              Standard forms also tend to reimburse spending that shrinks the
              overall claim, even if the cost isn&apos;t strictly
              &quot;extra.&quot; Paying a premium for expedited equipment can
              shorten the shutdown and save more income than it costs. Carriers
              rarely volunteer that. Timing matters too, since Florida&apos;s
              season runs June 1 to November 30 per the{" "}
              <a
                href="https://www.nhc.noaa.gov/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-primary underline hover:text-secondary"
              >
                National Hurricane Center
              </a>
              , and a storm claim means every vendor in your county is suddenly
              booked.
            </P>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
              {statsCards.map((card) => (
                <div
                  key={card.value}
                  className="bg-[#1B2639] rounded-lg px-5 py-6 text-center"
                >
                  <div className="text-secondary font-bold text-2xl md:text-3xl mb-2">
                    {card.value}
                  </div>
                  <div className="text-gray-300 text-xs leading-relaxed">
                    {card.label}
                  </div>
                </div>
              ))}
            </div>

            <H2>
              Extra Expense Is Not Business Income and Carriers Count on You
              Mixing Them Up
            </H2>
            <P>
              Owners hear &quot;business interruption&quot; and assume
              everything is handled. It isn&apos;t. The two coverages sit under
              different insuring language, carry separate limits, and need
              different proof. Blend them and the adjuster gets to attack
              whichever is weaker. The{" "}
              <a
                href="https://www.iii.org/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-primary underline hover:text-secondary"
              >
                Insurance Information Institute
              </a>{" "}
              covers the basics, but your declarations page controls, and some
              Florida policies cap Extra Expense far below the building limit.
            </P>

            <div className="overflow-x-auto my-6 rounded-lg shadow-md">
              <table className="w-full text-left border-collapse min-w-[520px]">
                <thead>
                  <tr className="bg-[#1B2639] text-white">
                    <th className="px-4 py-3 text-sm font-semibold"></th>
                    <th className="px-4 py-3 text-sm font-semibold">
                      Business Income
                    </th>
                    <th className="px-4 py-3 text-sm font-semibold">
                      Extra Expense
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {coverageTableRows.map((row, i) => (
                    <tr
                      key={row[0]}
                      className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      <td className="px-4 py-3 text-sm text-gray-700 font-medium">
                        {row[0]}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">
                        {row[1]}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">
                        {row[2]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="my-8 bg-orange-50 border-l-4 border-secondary rounded-r-lg px-6 py-5">
              <div className="text-secondary text-sm font-bold uppercase tracking-wider mb-2 text-left">
                From Our Surveys
              </div>
              <p className="text-[16px] leading-relaxed text-[#1B2639] text-left">
                Our surveys show business owners who submitted Extra Expense as
                its own itemized schedule were paid noticeably more than owners
                who folded it into one lump sum.
              </p>
            </div>

            <H2>Why Do Florida Insurers Cut These Claims?</H2>
            <P>
              Because it&apos;s the softest target on the file. Every dollar
              rests on a judgment call. Was it necessary, was it reasonable,
              would you have spent it anyway. On bigger commercial losses the
              carrier brings a forensic accountant, and post-storm South
              Florida pricing rarely matches their spreadsheet. A generator
              rental in a blackout week gets benchmarked against a quiet Tuesday
              in March. Even water-related losses get this treatment, as we
              noted in our piece on{" "}
              <Link
                href="/blog/who-is-responsible-for-water-damage-in-a-florida-condo-tips-for-protecting-your-property"
                className="text-primary underline hover:text-secondary"
              >
                who pays for water damage in a Florida condo
              </Link>
              .
            </P>

            <div className="my-8 bg-red-50 border-l-4 border-red-500 rounded-r-lg px-6 py-5">
              <div className="text-red-600 text-sm font-bold uppercase tracking-wider mb-2 text-left">
                Warning
              </div>
              <p className="text-[16px] leading-relaxed text-gray-700 text-left">
                Don&apos;t sign a release, cash a &quot;full and final&quot;
                check, or send a proof of loss before every extra cost is
                counted. Vendor invoices trickle in for weeks. Once you release
                the claim, late bills are yours.
              </p>
            </div>
            <P>
              Also watch your own emails. Calling a cost &quot;routine&quot; or
              &quot;ongoing&quot; hands the adjuster a quote to throw back at
              you.
            </P>

            <H2>
              The Claim Timeline and Where the Money Disappears?
            </H2>
            <div className="my-8">
              {timelineSteps.map((step, index) => (
                <div key={step}>
                  <div className="flex items-center gap-4">
                    <div className="w-9 h-9 shrink-0 rounded-full bg-[#1B2639] text-white flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                    <p className="text-[16px] leading-relaxed text-gray-700 text-left">
                      {step}
                    </p>
                  </div>
                  {index < timelineSteps.length - 1 ? (
                    <div className="ml-[17px] my-1 text-secondary font-bold">
                      &darr;
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
            <P>
              Step six is where owners fold. The offer looks official, payroll
              is due, cash is tight. It&apos;s still just an opening position.
              An SBA disaster loan can bridge a gap, though it&apos;s debt with
              interest and no substitute for a properly paid claim. Complaints
              about carrier conduct can go to the{" "}
              <a
                href="https://www.myfloridacfo.com/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-primary underline hover:text-secondary"
              >
                Florida Department of Financial Services
              </a>
              , and the{" "}
              <a
                href="https://www.floir.com/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-primary underline hover:text-secondary"
              >
                Office of Insurance Regulation
              </a>{" "}
              oversees the carriers themselves. The strongest lever, though, is
              simply a better-built file.
            </P>

            <div className="my-10 bg-gradient-to-r from-[#1B2639] to-[#012C6D] rounded-xl px-6 md:px-10 py-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Carrier Shorted Your Extra Expense Claim?
              </h2>
              <p className="text-gray-200 text-base md:text-lg mb-6 max-w-2xl mx-auto">
                Melamed Law PLLC reviews commercial property claims across
                Florida.
              </p>
              <a
                href="tel:9545290695"
                className="inline-block bg-secondary hover:bg-orange-400 text-white font-semibold text-base md:text-lg px-8 py-4 rounded-full transition-colors duration-300"
              >
                Call or text 954-529-0695
              </a>
            </div>

            <H2>How Melamed Law PLLC Recovers Extra Expenses</H2>
            <P>
              Based in Aventura, the firm takes on commercial and residential
              property claims against carriers throughout Miami-Dade, Broward,
              Palm Beach and the rest of the state. Whether the loss came from
              fire or a named storm, and the{" "}
              <Link
                href="/practice-areas/hurricane-damage"
                className="text-primary underline hover:text-secondary"
              >
                hurricane damage
              </Link>{" "}
              work is a big share of it, the Extra Expense playbook is dull and
              effective.
            </P>
            <Quote author="Aaron D. Melamed, Esq., Founder, Melamed Law PLLC">
              &ldquo;We read the policy first and the adjuster&apos;s numbers
              second. Carriers count on owners not knowing what their
              endorsements allow. Once that&apos;s on the table, the
              conversation changes.&rdquo;
            </Quote>
            <P>
              Read the policy before touching the adjuster&apos;s math. Rebuild
              the cost schedule so each charge ties to an invoice and a reason.
              Answer every &quot;necessity&quot; objection in writing with
              contractor timelines and vendor quotes. And when a carrier stalls
              or lowballs without a reasonable basis, escalate through the
              firm&apos;s{" "}
              <Link
                href="/practice-areas/bad-faith-claims"
                className="text-primary underline hover:text-secondary"
              >
                bad faith claims practice
              </Link>
              .
            </P>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
              <div className="bg-gray-100 border border-gray-300 rounded-lg px-5 py-5">
                <div className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-3 text-left">
                  Before &mdash; Claim handled alone
                </div>
                <ul className="space-y-2">
                  {beforePoints.map((point) => (
                    <li
                      key={point}
                      className="text-[15px] leading-relaxed text-gray-600 text-left flex gap-2"
                    >
                      <span className="text-gray-400 font-bold">&bull;</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#EEF3FB] border border-primary rounded-lg px-5 py-5">
                <div className="text-secondary text-sm font-bold uppercase tracking-wider mb-3 text-left">
                  After &mdash; Claim built by Melamed Law
                </div>
                <ul className="space-y-2">
                  {afterPoints.map((point) => (
                    <li
                      key={point}
                      className="text-[15px] leading-relaxed text-gray-700 text-left flex gap-2"
                    >
                      <span className="text-secondary font-bold">&bull;</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="mt-8 mb-4 text-xl md:text-2xl font-semibold text-[#1B2639] text-left">
              Our Documented Extra Expense Recovered
            </h3>
            <div className="my-6 rounded-lg shadow-md border border-gray-200">
              <div className="flex justify-between bg-[#1B2639] text-white px-4 py-2 text-xs font-semibold">
                <span>Approach</span>
                <span>Range</span>
              </div>
              <div className="px-4 py-4 space-y-4 bg-white">
                {recoveryRows.map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-sm text-gray-700 mb-1">
                      <span className="font-medium text-left">
                        {row.label}
                      </span>
                      <span className="font-semibold text-[#1B2639]">
                        {row.range}
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#012C6D] to-secondary rounded-full"
                        style={{ width: row.width }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="px-4 py-3 bg-gray-50 text-xs text-gray-500 text-left italic border-t border-gray-200">
                Illustrative ranges only, not a promise of results. Outcomes
                depend on policy limits, documentation and the loss itself.
              </p>
            </div>

            <div className="overflow-x-auto my-6 rounded-lg shadow-md">
              <table className="w-full text-left border-collapse min-w-[520px]">
                <thead>
                  <tr className="bg-[#1B2639] text-white">
                    <th className="px-4 py-3 text-sm font-semibold"></th>
                    <th className="px-4 py-3 text-sm font-semibold">
                      Accept offer
                    </th>
                    <th className="px-4 py-3 text-sm font-semibold">
                      Negotiate alone
                    </th>
                    <th className="px-4 py-3 text-sm font-semibold">
                      With counsel
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {leverageTableRows.map((row, i) => (
                    <tr
                      key={row[0]}
                      className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className={`px-4 py-3 text-sm ${
                            j === 0
                              ? "text-gray-700 font-medium"
                              : "text-gray-700"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <P>
              So, can a Florida business recover extra expenses after a covered
              property loss? Yes. The coverage is already in the policy. What
              gets paid depends on how the claim is built. Its also depend
              highly on who argues it.
            </P>

            <H2>Frequently Asked Questions</H2>
            <div className="space-y-6 my-6">
              {faqs.map((faq) => (
                <div key={faq.q}>
                  <h3 className="text-lg font-semibold text-[#1B2639] text-left mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-[16px] leading-relaxed text-gray-700 text-left">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>

            <div className="my-10 bg-gradient-to-r from-[#1B2639] to-[#012C6D] rounded-xl px-6 md:px-10 py-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Talk to Melamed Law PLLC
              </h2>
              <p className="text-gray-200 text-base md:text-lg mb-6 max-w-2xl mx-auto">
                Unsure you collected everything your policy owes? Get a second
                set of eyes.
              </p>
              <a
                href="tel:9545290695"
                className="inline-block bg-secondary hover:bg-orange-400 text-white font-semibold text-base md:text-lg px-8 py-4 rounded-full transition-colors duration-300"
              >
                Call or text 954-529-0695
              </a>
              <div className="mt-3">
                <Link
                  href="/contact"
                  className="text-gray-300 underline hover:text-white text-sm"
                >
                  melamedlawpllc.com/contact
                </Link>
              </div>
            </div>
          </article>

          {/* Sticky sidebar */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-xl md:text-2xl font-bold text-[#1B2639] border-b-2 border-gray-300 pb-3 mb-5 text-left">
                Recent Blog Posts
              </h2>
              <div className="space-y-4">
                <SidebarCard
                  href={`/blog/${BUSINESS_BLOG_SLUG}`}
                  image={FEATURED_IMAGE}
                  alt="Calculator, business expenses checklist, model storefront, and insurance shield on a desk beneath a water-damaged leaking ceiling."
                  title={TITLE}
                  date={PUBLISH_DATE}
                />
                <SidebarCard
                  href="/blog/can-a-florida-condo-association-file-insurance-claim-for-unit-owners"
                  image="/assets/static-blog/can-a-florida-condo-association-file-insurance-claim-for-unit-owners.webp"
                  alt="Attorney discussing an insurance claim form with condo unit owners beside law books and a Florida condominium building."
                  title="Can a Florida Condo Association File an Insurance Claim on Behalf of Unit Owners?"
                  date="November 29, 2026"
                />
                <SidebarCard
                  href="/blog/who-is-responsible-for-property-damage-in-florida-commercial-building"
                  image="/assets/static-blog/who-is-responsible-for-property-damage-in-florida-commercial-building.webp"
                  alt="Inspector with a clipboard pointing at a water-damaged leaking ceiling light beside a businesswoman in a Florida commercial space."
                  title="Who Is Responsible for Property Damage in a Florida Commercial Building?"
                  date="November 29, 2026"
                />
                {recentPosts.map((post) => (
                  <SidebarCard
                    key={post?.slug}
                    href={`/blog/${post?.slug}`}
                    image={post?.featuredImage?.image?.url}
                    alt={post?.featuredImage?.altText || post?.title}
                    title={post?.title}
                    date={
                      post?.createdAt
                        ? new Date(post.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : ""
                    }
                  />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </SectionLayout>
    </>
  );
};

export default BusinessExtraExpenseBlog;
