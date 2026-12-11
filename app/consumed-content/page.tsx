import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import Topbar from "@/components/Topbar";
import ConsumedContent from "@/components/ConsumedContent";
import { emojiIcon } from "@/content/sections";

export const metadata: Metadata = {
  title: "Consumed Content",
  description: "A searchable list of what I’ve read, watched, and listened to.",
  icons: emojiIcon("📚"),
};

export default function ConsumedContentPage() {
  return (
    <>
      <Topbar
        crumbs={[
          { href: "/education", label: "Education", icon: "🎓" },
          { href: "/consumed-content", label: "Consumed Content", icon: "📚" },
        ]}
      />
      <main className="page" data-screen-label="Consumed Content">
        <PageHead icon="📚" title="Consumed Content" sub="A running list of what I’ve read, watched, and listened to." />
        <article>
          <ConsumedContent />
        </article>
        <SiteNav />
        <SiteFooter />
      </main>
    </>
  );
}
