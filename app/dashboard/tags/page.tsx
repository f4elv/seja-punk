import { getTags } from "@/lib/queries/tags";
import { TagsClient } from "./tags-client";

export default async function TagsPage() {
  const tags = await getTags();
  return <TagsClient tags={tags} />;
}
