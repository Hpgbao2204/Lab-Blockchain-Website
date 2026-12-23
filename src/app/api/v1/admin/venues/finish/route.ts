import { revalidatePath } from "next/cache";
import { body, route } from "@/lib/api/handler";
import { finishVenueImport, venueImportFinishInput } from "@/server/services/venues";

/**
 * After the last chunk: `{ kind, run, prune }` removes the venues the file no longer lists, and
 * the cached venue pages are rebuilt on their next visit so they show the new data.
 */
export const POST = route(async ({ db, user, req }) => {
  const result = await finishVenueImport(db, user, await body(req, venueImportFinishInput));
  revalidatePath("/venues/conferences/[slug]", "page");
  revalidatePath("/venues/journals/[slug]", "page");
  return result;
});
