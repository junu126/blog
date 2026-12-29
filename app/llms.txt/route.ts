import { getPosts } from "@/lib/post";
import { llmsText } from "@/lib/seo";

export const dynamic = "force-static";

export async function GET() {
  const posts = (await getPosts()).filter((post) => !post.isDraft);
  return new Response(llmsText(posts), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
