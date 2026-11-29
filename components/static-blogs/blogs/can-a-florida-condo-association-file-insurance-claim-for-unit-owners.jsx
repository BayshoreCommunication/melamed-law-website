import Image from "next/image";
import Link from "next/link";
import GetAllPostData from "@/lib/GetAllPostData";
import SectionLayout from "@/components/shared/SectionLayout";
import PageHeroSection from "@/components/shared/PageHeroSection";

export const CONDO_BLOG_SLUG =
  "can-a-florida-condo-association-file-insurance-claim-for-unit-owners";

const TITLE =
  "Can a Florida Condo Association File an Insurance Claim on Behalf of Unit Owners?";

const META_DESCRIPTION =
  "Learn whether a Florida condo association can file a property damage insurance claim on behalf of unit owners, covering master policies, statutory authority, and coverage limits.";

const PUBLISH_DATE = "November 29, 2026";
const UPDATED_DATE = "November 29, 2026";

const FEATURED_IMAGE =
  "/assets/static-blog/can-a-florida-condo-association-file-insurance-claim-for-unit-owners.webp";

export const condoBlogMetadata = {
  title: "Can a Florida Condo Association File a Claim?",
  description: META_DESCRIPTION,
  alternates: {
    canonical: `https://www.melamedlawpllc.com/blog/${CONDO_BLOG_SLUG}`,
  },
  openGraph: {
    title: TITLE,
    description: META_DESCRIPTION,
    url: `https://www.melamedlawpllc.com/blog/${CONDO_BLOG_SLUG}`,
    type: "article",
    site_name: "melamedlawpllc.com",
    images: [
      {
        url: FEATURED_IMAGE,
        width: 1200,
        height: 630,
        alt: "Attorney discussing an insurance claim form with condo unit owners beside law books and a Florida condominium building.",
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
        "@id": `https://www.melamedlawpllc.com/blog/${CONDO_BLOG_SLUG}`,
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does the association's claim affect my individual premium?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Your HO-6 premium is set by your own carrier and your own claims history, not the association's.",
          },
        },
        {
          "@type": "Question",
          name: "Can I sue the association directly over a denied master policy claim?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sometimes, but Florida often requires DBPR arbitration first for disputes about the board's authority or handling.",
          },
        },
        {
          "@type": "Question",
          name: "What if the association's insurer goes insolvent mid-claim?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The Florida Insurance Guaranty Association steps in, covering losses up to statutory limits for the affected policy.",
          },
        },
      ],
    },
  ],
};

const statsCards = [
  {
    value: "25-35%",
    label: "of association budgets now go to insurance premiums",
  },
  {
    value: "3 years",
    label: "deadline to file a hurricane or windstorm claim",
  },
  {
    value: "10 days",
    label: "association must turn over the master policy on request",
  },
];

const masterPolicyTriggers = [
  "A burst pipe inside a shared wall that floods three units below",
  "Wind-driven rain through a failed roof membrane after a named storm",
  "A cracked stack line serving multiple floors",
];

const policyTableRows = [
  [
    "Who files the claim?",
    "The board or its property manager",
    "The individual owner",
  ],
  [
    "What it covers",
    "Structure, roof, common elements, shared pipes",
    "Interior finishes, contents, personal liability",
  ],
  [
    "Who picks the adjuster",
    "The association's chosen carrier and adjuster",
    "The owner's own carrier",
  ],
  [
    "Flood damage",
    "Separate NFIP or private flood policy required",
    "Separate NFIP or private flood policy required",
  ],
  [
    "Typical deductible payer",
    "Association, from reserves or a special assessment",
    "Owner, per the HO-6 terms",
  ],
];

const ownerSteps = [
  "Notify your HO-6 carrier immediately, regardless of what the board decides",
  "Request the master policy declarations page. Florida law gives 10 business days for a response",
  "Document your unit with photos and receipts before repairs start",
  "Put every request to the board in writing",
  "Track your deadline. Three years for hurricane loss, two years for most other claims",
];

const protectSteps = [
  "Read your declaration of condominium before a loss happens",
  "Confirm whether your building carries bare walls or all-in coverage",
  "Keep your HO-6 limits updated as renovation costs climb",
  "Ask your board, in writing, for its claims-handling policy",
  "Get a second opinion before accepting a low settlement offer",
];

const faqs = [
  {
    q: "Does the association's claim affect my individual premium?",
    a: "No. Your HO-6 premium is set by your own carrier and your own claims history, not the association's.",
  },
  {
    q: "Can I sue the association directly over a denied master policy claim?",
    a: "Sometimes, but Florida often requires DBPR arbitration first for disputes about the board's authority or handling.",
  },
  {
    q: "What if the association's insurer goes insolvent mid-claim?",
    a: "The Florida Insurance Guaranty Association steps in, covering losses up to statutory limits for the affected policy.",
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

const CondoBlog = async () => {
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
                alt="Attorney discussing an insurance claim form with condo unit owners beside law books and a Florida condominium building."
                title="Can a Florida Condo Association File an Insurance Claim on Behalf of Unit Owners?"
                className="w-full h-auto rounded-lg"
                priority
              />
              <figcaption className="mt-2 text-sm text-gray-500 text-left italic">
                Understand Florida condo association authority, master insurance
                policies, and unit owner rights when filing property damage
                claims.
              </figcaption>
            </figure>

            <P>
              Yes, however, only for damage to the building itself. A Florida
              condo association can and must file a claim under its master
              policy for common elements, shared systems, and the structure. It
              cannot file or collect on a unit owner&apos;s personal HO-6
              policy.
            </P>

            <div className="my-8 bg-[#EEF3FB] border-l-4 border-primary rounded-r-lg px-6 py-5">
              <h2 className="text-xl md:text-2xl font-bold text-[#1B2639] text-left mb-3">
                Key Takeaways
              </h2>
              <ul className="space-y-2">
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    Florida Statute requires the association to insure the
                    building, common elements, and shared systems.
                  </span>
                </li>
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    Unit owners insure everything from the drywall in, plus
                    contents, under a separate HO-6 policy.
                  </span>
                </li>
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    A board that skips a claim to dodge a premium hike may be
                    breaching its fiduciary duty.
                  </span>
                </li>
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    Two claims can run at once. One property loss, two policies,
                    two separate filings.
                  </span>
                </li>
                <li className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2">
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>
                    Disputes over the board&apos;s insurance decisions can go to
                    DBPR arbitration or circuit court.
                  </span>
                </li>
              </ul>
            </div>

            <H2>Who Actually Owns the Duty to File?</H2>
            <P>
              The association owns the building. That duty is not optional.{" "}
              <a
                href="http://www.leg.state.fl.us/statutes/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-primary underline hover:text-secondary"
              >
                Florida Statute 718.111(11)
              </a>{" "}
              puts the burden on the board: maintain adequate property
              insurance for the condominium property and file when a covered
              loss hits it. That&apos;s not a suggestion. It&apos;s a mandate
              every association operates under.
            </P>
            <P>
              A single owner cannot file against the association&apos;s master
              policy. That right belongs to the board, or whoever it
              authorizes, usually a property manager or public adjuster.
            </P>
            <P>
              Our surveys of Florida condo cases show the confusion rarely
              starts with the statute. It starts when owners assume one phone
              call covers everything.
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
              What Damage Triggers the Association&apos;s Master Policy?
            </H2>
            <P>
              Roofs, hallways, elevators, shared pipes, exterior walls. If
              it&apos;s a common element, it&apos;s the board&apos;s claim to
              file, not yours.
            </P>
            <ul className="space-y-2 my-6">
              {masterPolicyTriggers.map((item) => (
                <li
                  key={item}
                  className="text-[16px] leading-relaxed text-gray-700 text-left flex gap-2"
                >
                  <span className="text-secondary font-bold">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <P>
              The association&apos;s carrier takes the lead on any
              common-element source. The owner&apos;s HO-6 handles only
              what&apos;s inside the unit.
            </P>

            <H2>
              Can the Association File for Damage Inside a Private Unit?
            </H2>
            <P>
              Sometimes. It depends on the policy type your building carries.
              Florida condo buildings generally carry one of two master policy
              structures: bare walls in or all-in. A bare walls policy stops at
              the unfinished drywall. An all-in policy extends to original
              fixtures and finishes installed when the building was built.
            </P>
            <P>
              Under an all-in policy, the association&apos;s claim can reach
              inside your unit for the original build-out. Upgrades you paid
              for yourself almost never fall under that umbrella.
            </P>

            <div className="overflow-x-auto my-6 rounded-lg shadow-md">
              <table className="w-full text-left border-collapse min-w-[520px]">
                <thead>
                  <tr className="bg-[#1B2639] text-white">
                    <th className="px-4 py-3 text-sm font-semibold">
                      Question
                    </th>
                    <th className="px-4 py-3 text-sm font-semibold">
                      Master Policy (Association)
                    </th>
                    <th className="px-4 py-3 text-sm font-semibold">
                      HO-6 Policy (Unit Owner)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {policyTableRows.map((row, i) => (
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

            <Quote author="Florida condominium insurance practice commentary, 2026">
              Boards that treat the master policy as a formality end up
              shifting real losses onto owners who had no say in the decision.
              Authority under 718.111 comes with accountability, not just
              discretion.
            </Quote>

            <H2>
              What Happens When the Board Refuses to File a Claim?
            </H2>
            <P>
              Many owners lose the most money here. Boards sometimes skip
              filing to avoid a premium increase at renewal. They pass a
              special assessment instead and call it a business decision. It
              isn&apos;t always one they&apos;re entitled to make.
            </P>
            <P>
              Officers and directors owe a fiduciary duty to every member.
              Declining to file a claim purely to protect next year&apos;s
              premium can breach that duty. Owners who suspect this is happening
              have real options, including{" "}
              <a
                href="http://www.myfloridalicense.com/dbpr/"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="text-primary underline hover:text-secondary"
              >
                DBPR arbitration
              </a>{" "}
              under Section 718.1255 or circuit court. Unit owners can request
              records, review association decisions, challenge improper actions,
              and pursue available remedies under Florida law.
            </P>
            <P>
              This is where our practice steps in. When a board stalls or
              underreports a loss, we push the claim forward.
            </P>

            <div className="my-10 bg-gradient-to-r from-[#1B2639] to-[#012C6D] rounded-xl px-6 md:px-10 py-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Stuck Between Your Board and Your Insurer?
              </h2>
              <p className="text-gray-200 text-base md:text-lg mb-6 max-w-2xl mx-auto">
                If your association is dragging its feet on a claim affecting
                your unit, don&apos;t wait on the next board meeting. Melamed
                Law reviews the master policy, governing documents, and your
                HO-6 side by side, then shows you exactly where the gap sits.
              </p>
              <a
                href="tel:9545290695"
                className="inline-block bg-secondary hover:bg-orange-400 text-white font-semibold text-base md:text-lg px-8 py-4 rounded-full transition-colors duration-300"
              >
                Call 954-529-0695 for a free case review
              </a>
            </div>

            <H2>
              What Should Unit Owners Do If They&apos;re Left Out of the
              Process?
            </H2>
            <P>
              Don&apos;t wait on the board&apos;s timeline. Your own claim
              clock is running.
            </P>
            <ul className="space-y-2 my-6">
              {ownerSteps.map((step) => (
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
              A unit owner who waits on the association to &quot;handle
              it&quot; often discovers, months later, that nothing was ever
              filed.
            </P>

            <H2>How Melamed Law Approaches These Disputes</H2>
            <P>
              Two policies, one loss and a board that may not be moving fast
              enough. That&apos;s where our firm works.
            </P>
            <P>
              Aaron Melamed built this practice around Florida property damage
              claims specifically, not general litigation with insurance on the
              side. That focus matters when a case turns on reading a
              declaration of condominium against a master policy, then lining it
              up with the owner&apos;s HO-6 terms.
            </P>
            <Quote author="Aaron D. Melamed, Esq., Melamed Law PLLC">
              Most owners come to us after the board has already made a
              decision they weren&apos;t part of. Our job is figuring out
              whether that decision was lawful, and if it wasn&apos;t, making
              the association fix it.
            </Quote>
            <P>
              The firm reviews governing documents, master policy declarations,
              and denial letters together to determine whether the association
              met its statutory duty. For claims tied to a shared building
              system, the firm&apos;s{" "}
              <Link
                href="/practice-areas/water-damage"
                className="text-primary underline hover:text-secondary"
              >
                water damage claims page
              </Link>{" "}
              covers the most common condo scenario.
            </P>
            <P>
              Storm-driven losses follow a similar pattern, explained on our{" "}
              <Link
                href="/practice-areas/hurricane-damage"
                className="text-primary underline hover:text-secondary"
              >
                hurricane damage claims page
              </Link>
              . When the dispute is about how the insurer handled the claim
              rather than coverage itself, our{" "}
              <Link
                href="/practice-areas/bad-faith-claims"
                className="text-primary underline hover:text-secondary"
              >
                bad faith claims practice page
              </Link>{" "}
              explains what that looks like.
            </P>

            <H2>
              Protecting Your Claim When Two Policies Are Involved
            </H2>
            <ul className="space-y-2 my-6">
              {protectSteps.map((step) => (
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
              Our related piece on{" "}
              <Link
                href="/blog/who-is-responsible-for-water-damage-in-a-florida-condo-tips-for-protecting-your-property"
                className="text-primary underline hover:text-secondary"
              >
                water damage responsibility in Florida condos
              </Link>{" "}
              goes deeper into liability splits when the source isn&apos;t
              obvious.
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
                Let Melamed Law Sort Out the Coverage Gap
              </h2>
              <p className="text-gray-200 text-base md:text-lg mb-6 max-w-2xl mx-auto">
                Melamed Law reads the fine print for a living. Call for a free,
                no-obligation case review.
              </p>
              <a
                href="tel:9545290695"
                className="inline-block bg-secondary hover:bg-orange-400 text-white font-semibold text-base md:text-lg px-8 py-4 rounded-full transition-colors duration-300"
              >
                Call 954-529-0695 | Se Habla Espa&ntilde;ol | Free Case Review
              </a>
            </div>

            <h2 className="mt-10 mb-4 text-2xl md:text-3xl font-bold text-[#1B2639] text-left">
              Disclaimer
            </h2>
            <p className="mt-2 pt-2 border-t border-gray-200 text-sm text-gray-500 text-left italic">
              This blog is informational purposes only. For additional
              information, please contact{" "}
              <Link href="/contact" className="underline hover:text-primary">
                Melamed Law
              </Link>
              .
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
                  href={`/blog/${CONDO_BLOG_SLUG}`}
                  image={FEATURED_IMAGE}
                  alt="Attorney discussing an insurance claim form with condo unit owners beside law books and a Florida condominium building."
                  title={TITLE}
                  date={PUBLISH_DATE}
                />
                <SidebarCard
                  href="/blog/who-is-responsible-for-property-damage-in-florida-commercial-building"
                  image="/assets/static-blog/who-is-responsible-for-property-damage-in-florida-commercial-building.webp"
                  alt="Inspector with a clipboard pointing at a water-damaged leaking ceiling light beside a businesswoman in a Florida commercial space."
                  title="Who Is Responsible for Property Damage in a Florida Commercial Building?"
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

export default CondoBlog;
