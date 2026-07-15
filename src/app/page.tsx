import { HomeSections } from "@/components/sections/HomeSections";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  path: "/",
});

export default function Home() {
  return <HomeSections />;
}
