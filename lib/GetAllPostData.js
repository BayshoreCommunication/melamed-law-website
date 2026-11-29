export default async function GetAllPostData() {
  try {
    const bloData = await fetch(
      "https://backend-melamed-law-website-sigma.vercel.app/site/blog",
      {
        next: { revalidate: 200 },
      }
    );
    return await bloData.json();
  } catch (error) {
    return { data: [] };
  }
}
