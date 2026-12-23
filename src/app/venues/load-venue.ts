import "server-only";
import { cache } from "react";
import type { VenueKind } from "@/lib/venues/topics";
import { getDb } from "@/server/db";
import { getVenue } from "@/server/services/venues";

/**
 * One query per page render: `generateMetadata` and the page share the row instead of each
 * fetching it.
 */
export const loadVenue = cache(async (kind: VenueKind, slug: string) => getVenue(await getDb(), kind, slug));

