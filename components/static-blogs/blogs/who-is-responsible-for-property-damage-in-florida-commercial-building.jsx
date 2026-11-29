import Image from "next/image";
import Link from "next/link";
import GetAllPostData from "@/lib/GetAllPostData";
import SectionLayout from "@/components/shared/SectionLayout";
import PageHeroSection from "@/components/shared/PageHeroSection";

export const STATIC_BLOG_SLUG =
  "who-is-responsible-for-property-damage-in-florida-commercial-building";

const TITLE =
  "Who Is Responsible for Property Damage in a Florida Commercial Building?";

const META_DESCRIPTION =
  "Learn who is legally responsible for property damage in a Florida commercial building, covering landlord vs. tenant obligations, lease terms, and insurance claims.";

const PUBLISH_DATE = "November 29, 2026";
const UPDATED_DATE = "November 29, 2026";

export const staticBlogMetadata = {
  title: "Who's Liable for Commercial Property Damage in FL?",
  description: META_DESCRIPTION,
  alternates: {
    canonical: `https://www.melamedlawpllc.com/blog/${STATIC_BLOG_SLUG}`,
  },
  openGraph: {
    title: TITLE,
    description: META_DESCRIPTION,
    url: `https://www.melamedlawpllc.com/blog/${STATIC_BLOG_SLUG}`,
    type: "article",
    site_name: "melamedlawpllc.com",
    images: [
      {
        url: "/assets/static-blog/who-is-responsible-for-property-damage-in-florida-commercial-building.webp",
        width: 1200,
        height: 630,
        alt: "Inspector with a clipboard pointing at a water-damaged leaking ceiling light beside a businesswoman in a Florida commercial space.",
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
      image: `https://www.melamedlawpllc.com/assets/static-blog/who-is-responsible-for-property-damage-in-florida-commercial-building.webp`,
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
        "@id": `https://www.melamedlawpllc.com/blog/${STATIC_BLOG_SLUG}`,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Can a tenant sue a landlord for lost business income after property damage?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Only if the lease or landlord's negligence supports it. Business interruption losses usually run through the tenant's own policy, not a lawsuit against the landlord.",
          },
        },
        {
          "@type": "Question",
          name: "Does flood damage get covered the same way as hurricane wind damage?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Standard commercial property policies exclude flood. You need a separate flood policy, often through the NFIP or a private surplus carrier, to recover flood losses.",
          },
        },
        {
          "@type": "Question",
          name: "What happens if the commercial building is condemned after the damage?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Condemnation typically triggers lease termination clauses. Both parties may lose their claim to the space, and insurance proceeds get distributed based on policy and lienholder priority, not lease terms.",
          },
        },
      ],
    },
  ],
};

const glanceRows = [
  ["Roof, structure", "If lease says so", "If lease is silent"],
  ["Common areas", "Usually, yes", "Rare, unless triple net"],
  ["Interior build-out", "Rarely", "Nearly always"],
  ["HVAC, plumbing", "Lease-dependent", "Lease-dependent"],
  ["Storm loss", "Insurance-driven", "Insurance-driven"],
];

const highlightCards = [
  {
    label: "Fast",
    title: "REPORTING WINDOW",
    text: "Report loss early, don't wait",
  },
  {
    label: "Strict",
    title: "INSURER TIMELINE",
    text: "Carriers must act, not stall",
  },
  {
    label: "Direct",
    title: "CLAIM CONTROL",
    text: "You negotiate, not a contractor",
  },
];

const actionSteps = [
  "Photograph everything before cleanup begins.",
  "Pull your lease and read the repair language the same day.",
  "Report the loss in writing as soon as possible, not after a full inspection.",
  "Skip contractor assignment paperwork until you understand what it actually signs away.",
  "Get a professional review before accepting the first number a carrier offers.",
];

const faqs = [
  {
    q: "Can a tenant sue a landlord for lost business income after property damage?",
    a: "Only if the lease or landlord's negligence supports it. Business interruption losses usually run through the tenant's own policy, not a lawsuit against the landlord.",
  },
  {
    q: "Does flood damage get covered the same way as hurricane wind damage?",
    a: "No. Standard commercial property policies exclude flood. You need a separate flood policy, often through the NFIP or a private surplus carrier, to recover flood losses.",
  },
  {
    q: "What happens if the commercial building is condemned after the damage?",
    a: "Condemnation typically triggers lease termination clauses. Both parties may lose their claim to the space, and insurance proceeds get distributed based on policy and lienholder priority, not lease terms.",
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

const StaticPropertyDamageBlog = async () => {
  let recentPosts = [];
  try {
    const blogPostData = await GetAllPostData();
    recentPosts = (blogPostData?.data || [])
      ?.filter((post) => post.published === true)
      ?.slice(0, 4);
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
                src="/assets/static-blog/who-is-responsible-for-property-damage-in-florida-commercial-building.webp"
                alt="Inspector with a clipboard pointing at a water-damaged leaking ceiling light beside a businesswoman in a Florida commercial space."
                title="Who Is Responsible for Property Damage in a Florida Commercial Building?"
                className="w-full h-auto rounded-lg"
                priority
              />
              <figcaption className="mt-2 text-sm text-gray-500 text-left italic">
                Understand landlord and tenant liability for water and
                structural property damage in Florida commercial buildings.
              </figcaption>
            </figure>

            <P>
              It depends on 3 things. What your lease says. What caused the
              damage. What your insurance policy covers. Landlords typically
              handle the structure and shared spaces. Tenants handle their own
              space, unless the lease says otherwise.
            </P>

            <div className="my-8 bg-[#EEF3FB] border-l-4 border-primary rounded-r-lg px-6 py-5">
              <h2 className="text-xl md:text-2xl font-bold text-[#1B2639] text-left mb-3">
                Key Takeaways
              </h2>
              <ul className="space-y-2">
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    Florida doesn&apos;t have the same protection rule for
                    commercial tenants and residential tenants. A vague lease
                    usually favors the landlord, not the tenant.
                  </span>
                </li>
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    There&apos;s a real window for reporting property damage to
                    your insurer, and it&apos;s shorter than most owners assume.
                  </span>
                </li>
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    Insurers are required to move on your claim within a set
                    number of days. Slow-walking a decision isn&apos;t allowed
                    anymore, though it still happens.
                  </span>
                </li>
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    Handing your claim off to a contractor through an assignment
                    agreement doesn&apos;t work the way it used to. You&apos;re
                    dealing with the carrier directly now.
                  </span>
                </li>
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    A landlord can still end up liable for a contractor&apos;s
                    error if the landlord knew about the hazard first.
                  </span>
                </li>
              </ul>
            </div>

            <H2>
              Does Florida Law Make the Landlord Responsible by Default?
            </H2>
            <P>
              Not automatically. This confuses more tenants than anything else
              in a commercial lease dispute. Residential renters get a fair
              number of built-in protections. Commercial tenants don&apos;t get
              that safety net. Florida courts lean toward the idea that a
              landlord only owes a repair duty it clearly agreed to in writing.
            </P>
            <P>
              There&apos;s a well-known case involving a waterfront lease where
              the tenant assumed the landlord would cover a major structural
              repair, simply because it seemed obvious. The lease never said so
              in writing. The tenant ended up paying for it. Common sense lost
              to contract language.
            </P>
            <P>
              This is the exact blind spot Melamed Law PLLC helps clients close
              before it costs them, reviewing lease language line by line so
              nobody finds out the hard way, mid-storm-season, who&apos;s
              actually on the hook.
            </P>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8">
              {highlightCards.map((card) => (
                <div
                  key={card.title}
                  className="bg-[#1B2639] rounded-lg px-5 py-6 text-center"
                >
                  <div className="text-secondary text-sm font-semibold uppercase tracking-wider mb-1">
                    {card.label}
                  </div>
                  <div className="text-white font-bold text-sm mb-2">
                    {card.title}
                  </div>
                  <div className="text-gray-300 text-xs leading-relaxed">
                    {card.text}
                  </div>
                </div>
              ))}
            </div>

            <H2>What Does the Lease Actually Decide?</H2>
            <P>
              The lease carries more weight here than almost anything else.
              Florida gives landlords and tenants wide latitude to write their
              own terms.
            </P>
            <P>
              Some leases push nearly every cost onto the tenant. Others put
              most of it back on the landlord. Plenty sit somewhere in the
              middle, and that middle ground is where disagreements usually
              start.
            </P>
            <P>
              A strong lease spells out who repairs what, how fast, and what
              happens to rent if the space becomes unusable. A weak one leaves
              that all open to interpretation, which is exactly where litigation
              begins.
            </P>

            <h3 className="mt-8 mb-4 text-xl md:text-2xl font-semibold text-[#1B2639] text-left">
              Landlord vs Tenant, at a Glance
            </h3>
            <div className="overflow-x-auto my-6 rounded-lg shadow-md">
              <table className="w-full text-left border-collapse min-w-[480px]">
                <thead>
                  <tr className="bg-[#1B2639] text-white">
                    <th className="px-4 py-3 text-sm font-semibold">
                      Damage Type
                    </th>
                    <th className="px-4 py-3 text-sm font-semibold">
                      Usually Landlord
                    </th>
                    <th className="px-4 py-3 text-sm font-semibold">
                      Usually Tenant
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {glanceRows.map((row, i) => (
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

            <H2>Who Pays After a Hurricane Actually Hits?</H2>
            <P>
              Neither party covers it first, not out of pocket. Insurance does.
              And Florida tightened the rules on how fast owners need to move
              after a loss.
            </P>
            <P>
              Report too late, and a carrier has real grounds to deny the claim
              outright, even when the damage is completely legitimate. Owners
              who wait weeks to report, hoping for a cleaner estimate first,
              routinely end up worse off than owners who call the same day.
            </P>
            <Quote author="Aaron D. Melamed, Esq., Founder, Melamed Law PLLC">
              Most commercial owners think their lease decides everything. It
              doesn&apos;t. The insurance policy is what actually pays for the
              rebuild, and the lease only decides who fights that battle. We see
              owners lose leverage in the first thirty days simply because they
              didn&apos;t know the time was already running.
            </Quote>
            <P>
              We see this pattern across nearly every storm season. Clients who
              bring us in within the first few weeks recover more, and face
              fewer disputed line items, than clients who wait until the claim
              already feels stuck.
            </P>

            <H2>How Fast Does Your Insurer Actually Have to Respond?</H2>
            <P>
              Faster than carriers would like.{" "}
              <a
                href="http://www.leg.state.fl.us/statutes/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-primary underline hover:text-secondary"
              >
                Florida law
              </a>{" "}
              no longer lets insurers sit on a commercial claim for months
              without a decision.
            </P>
            <P>
              Once you report a loss, the insurer has to acknowledge it, inspect
              it, and eventually pay or deny it, all within defined timeframes.
              That timeline used to be looser. It isn&apos;t anymore, and that
              shift favors owners who know how to use it.
            </P>
            <P>
              Assignment of benefits, the old workaround where a contractor
              essentially took over your claim on your behalf, doesn&apos;t
              function the way it once did. You&apos;re the one negotiating with
              the carrier now, which means the strength of your documentation
              and your legal strategy matter more than ever.
            </P>
            <P>
              That makes the early paperwork especially important. Keep the
              photos, estimates, invoices, repair records and every message with
              the insurer in one place. If the carrier underpays or denies part
              of the claim, those records can become the evidence showing what
              was damaged, cost and what the policy actually covers.
            </P>

            <H2>Can a Landlord Be Liable for a Contractor&apos;s Mistake?</H2>
            <P>
              Sometimes. Florida generally shields owners from a
              contractor&apos;s own errors. There&apos;s a real exception, and
              it&apos;s the one that catches owners off guard.
            </P>
            <P>
              If a landlord already knew about a hazard, a loose wire, a weak
              railing, a known leak, and let a contractor walk into that
              condition anyway, liability can land back on the owner. The
              independent contractor label doesn&apos;t erase that
              responsibility.
            </P>
            <P>
              This comes up constantly with roofing crews, HVAC vendors, and
              water mitigation teams brought in after a storm. Knowing about a
              risk and doing nothing about it is where owners get exposed.
            </P>
            <Quote author="Florida commercial litigation practice commentary">
              Property owners can&apos;t outsource responsibility just by hiring
              outside help. If they knew about a dangerous condition and did
              nothing, that knowledge follows them into court.
            </Quote>

            <H2>
              What Should You Actually Do the Day You Find Damage?
            </H2>
            <P>
              Document it. Call your insurance company. Hold off on signing
              anything a contractor hands you on site.
            </P>
            <ul className="space-y-2 my-6">
              {actionSteps.map((step) => (
                <li
                  key={step}
                  className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2"
                >
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <P>
              This is the process Melamed Law PLLC runs for owners handling
              hurricane damage, water damage, and disputed or denied claims.
              Owners who come to us early keep more control than ones who wait
              for a denial letter to decide things for them.
            </P>

            <div className="my-10 bg-gradient-to-r from-[#1B2639] to-[#012C6D] rounded-xl px-6 md:px-10 py-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Damage Already Happened? Don&apos;t Wait to Find Out Who Pays.
              </h2>
              <p className="text-gray-200 text-base md:text-lg mb-6 max-w-2xl mx-auto">
                Melamed Law PLLC reviews your lease, your policy, and your
                denial letter before you say another word to the adjuster.
              </p>
              <a
                href="tel:9545290695"
                className="inline-block bg-secondary hover:bg-orange-400 text-white font-semibold text-base md:text-lg px-8 py-4 rounded-full transition-colors duration-300"
              >
                Call 954-529-0695 for a Case Review
              </a>
            </div>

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

            <p className="mt-10 pt-6 border-t border-gray-200 text-sm text-gray-500 text-left italic">
              Disclaimer: This article is for informational purposes and is not
              legal advice for your specific situation. Contact{" "}
              <Link href="/contact" className="underline hover:text-primary">
                Melamed Law PLLC
              </Link>
              , which represents commercial and residential property owners
              throughout Florida in insurance claim disputes.
            </p>
          </article>

          {/* Sticky sidebar */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-xl md:text-2xl font-bold text-[#1B2639] border-b-2 border-gray-300 pb-3 mb-5 text-left">
                Recent Blog Posts
              </h2>
              <div className="space-y-4">
                <SidebarCard
                  href={`/blog/${STATIC_BLOG_SLUG}`}
                  image="/assets/static-blog/who-is-responsible-for-property-damage-in-florida-commercial-building.webp"
                  alt="Inspector with a clipboard pointing at a water-damaged leaking ceiling light beside a businesswoman in a Florida commercial space."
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
                  href="/blog/can-a-florida-business-recover-extra-expenses-property-loss"
                  image="/assets/static-blog/can-a-florida-business-recover-extra-expenses-property-loss.webp"
                  alt="Calculator, business expenses checklist, model storefront, and insurance shield on a desk beneath a water-damaged leaking ceiling."
                  title="Can a Florida Business Recover Extra Expenses After a Covered Property Loss?"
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

export default StaticPropertyDamageBlog;
