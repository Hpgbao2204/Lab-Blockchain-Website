-- GIN indexes for jsonb containment (`topics @> '["x"]'`): similar venues and the topic/area filters
CREATE INDEX IF NOT EXISTS "venues_topics_gin_idx" ON "venues" USING gin ("topics");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "venues_areas_gin_idx" ON "venues" USING gin ("areas");