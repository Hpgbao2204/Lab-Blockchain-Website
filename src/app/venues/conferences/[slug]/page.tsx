import { notFound } from "next/navigation";
import { VenueDetail, venueMetadata } from "@/components/venues/venue-detail";
import { getDb } from "@/server/db";
import { similarVenues } from "@/server/services/venues";
import { loadVenue } from "@/app/venues/load-venue";

/**
 * The venue data is fixed, so each page is rendered once and then served from Vercel's cache
 * until the next deploy (a venue import still revalidates it). Every crawler hit used to wake the
 * database, which used up Neon's free-plan quota.
 */
export const revalidate = false;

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
