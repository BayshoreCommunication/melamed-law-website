import Image from "next/image";
import React from "react";
import SectionLayout from "../shared/SectionLayout";
import Link from "next/link";
import ScrollMotionEffect from "../motion/ScrollMotionEffect";
import GetAllPostData from "@/lib/GetAllPostData";

const STATIC_BLOG_POST = {
  slug: "who-is-responsible-for-property-damage-in-florida-commercial-building",
  image:
    "/assets/static-blog/who-is-responsible-for-property-damage-in-florida-commercial-building.webp",
  altText:
    "Inspector with a clipboard pointing at a water-damaged leaking ceiling light beside a businesswoman in a Florida commercial space.",
  category: "Property Damage",
  date: "November 29, 2026",
  title:
    "Who Is Responsible for Property Damage in a Florida Commercial Building?",
  excerpt:
    "Learn who is legally responsible for property damage in a Florida commercial building, covering landlord vs. tenant obligations, lease terms, and insurance claims.",
};

const CONDO_BLOG_POST = {
  slug: "can-a-florida-condo-association-file-insurance-claim-for-unit-owners",
  image:
    "/assets/static-blog/can-a-florida-condo-association-file-insurance-claim-for-unit-owners.webp",
  altText:
    "Attorney discussing an insurance claim form with condo unit owners beside law books and a Florida condominium building.",
  category: "Property Damage",
  date: "November 29, 2026",
  title:
    "Can a Florida Condo Association File an Insurance Claim on Behalf of Unit Owners?",
  excerpt:
    "Learn whether a Florida condo association can file a property damage insurance claim on behalf of unit owners, covering master policies, statutory authority, and coverage limits.",
};

const BUSINESS_BLOG_POST = {
  slug: "can-a-florida-business-recover-extra-expenses-property-loss",
  image:
    "/assets/static-blog/can-a-florida-business-recover-extra-expenses-property-loss.webp",
  altText:
    "Calculator, business expenses checklist, model storefront, and insurance shield on a desk beneath a water-damaged leaking ceiling.",
  category: "Property Damage",
  date: "November 29, 2026",
  title:
    "Can a Florida Business Recover Extra Expenses After a Covered Property Loss?",
  excerpt:
    "Learn whether a Florida business can recover extra expenses like temporary relocation, equipment rental, and additional operating costs after a covered property loss.",
};

const BlogCard = ({ post }) => (
  <Link href={`/blog/${post?.slug}`}>
    <div className=" bg-white shadow-md rounded-md">
      <Image
        width={1800}
        height={300}
        src={post?.featuredImage?.image?.url || post?.image}
        alt={post?.featuredImage?.altText || post?.altText}
        className="bg-center bg-cover"
      />
      <div className="pt-2 pb-8 px-4">
        <div className="text-sm text-gray-500 flex items-center mt-1 justify-between">
          <span> {post?.category || "Blog post"}</span>
          <span> {post?.date}</span>
        </div>
        <h1 className="font-semibold  text-2xl text-black text-center md:text-left mt-5 line-clamp-2">
          {post?.title}
        </h1>
        <div className="text-md text-black text-center md:text-left mt-2 line-clamp-2">
          {post?.excerpt}
        </div>
        <div className="mt-6 flex justify-center md:justify-start">
          <div className="text-secondary font-normal text-lg bg-none px-4 py-2 rounded-full hover:bg-secondary hover:text-white border-2 border-secondary  cursor-pointer">
            Read More
          </div>
        </div>
      </div>
    </div>
  </Link>
);

const BlogMainSection = async () => {
  const blogPostData = await GetAllPostData();

  const postDate = (date) => {
    const formattedDate = new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    return formattedDate;
  };

  return (
    <section className="bg-white">
      <div className="container py-10 md:py-20">
        <div>
          <ScrollMotionEffect effect="fade-up" duration="2000">
            <h2 className="text-stone-950 !font-semibold text-3xl md:text-5xl mb-1 md:mb-12 text-center">
              Our Recent Blog Post
            </h2>
          </ScrollMotionEffect>
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8  justify-center text-center h-full">
              <ScrollMotionEffect effect="fade-up" duration="2000">
                <BlogCard post={STATIC_BLOG_POST} />
              </ScrollMotionEffect>
              <ScrollMotionEffect effect="fade-up" duration="2000">
                <BlogCard post={CONDO_BLOG_POST} />
              </ScrollMotionEffect>
              <ScrollMotionEffect effect="fade-up" duration="2000">
                <BlogCard post={BUSINESS_BLOG_POST} />
              </ScrollMotionEffect>
              {blogPostData?.data
                ?.filter((pub, no) => pub.published === true)
                ?.map((blogs, index) => (
                  <ScrollMotionEffect
                    effect="fade-up"
                    duration="2000"
                    key={index}
                  >
                    <BlogCard
                      post={{
                        ...blogs,
                        date: postDate(blogs?.createdAt),
                        excerpt: blogs?.body
                          ?.replace(/<\/?[^>]+(>|$)/g, "")
                          ?.trim(),
                      }}
                    />
                  </ScrollMotionEffect>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogMainSection;
