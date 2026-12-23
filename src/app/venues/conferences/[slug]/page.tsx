import { notFound } from "next/navigation";
import { VenueDetail, venueMetadata } from "@/components/venues/venue-detail";
import { getDb } from "@/server/db";
import { similarVenues } from "@/server/services/venues";
import { loadVenue } from "@/app/venues/load-venue";

/**
 * Rendered once and served from Vercel's cache for a day; a venue import revalidates it at once.
 * Every crawler hit used to wake the database (the sitemap lists tens of thousands of venues),
 * which used up Neon's free-plan quota.
 */
export const revalidate = 86400;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const v = await loadVenue("conference", (await params).slug);
  return v ? venueMetadata(v) : {};
}

export default async function Page({ params }: Props) {
  const v = await loadVenue("conference", (await params).slug);
  if (!v) notFound();
  return <VenueDetail v={v} similar={await similarVenues(await getDb(), v)} />;
}
