import { getPublishedArticles } from "@/lib/queries/articles";
import { getDomainsWithCount } from "@/lib/queries/domain";
import { getTagsWithCount } from "@/lib/queries/tags";
import { ExplorarClient } from "./explorar-client";

type Props = {
  searchParams: Promise<{ dominio?: string; tag?: string }>;
};

export default async function ExplorarPage({ searchParams }: Props) {
  const { dominio, tag } = await searchParams;

  const [allArticles, domains, tags] = await Promise.all([
    getPublishedArticles(),
    getDomainsWithCount(),
    getTagsWithCount(),
  ]);

  const filtered = allArticles.filter((article) => {
    const matchDomain = dominio ? article.domain.slug === dominio : true;
    const matchTag = tag ? article.tags.some((t) => t.tag.slug === tag) : true;
    return matchDomain && matchTag;
  });

  return (
    <ExplorarClient
      articles={filtered}
      domains={domains}
      tags={tags}
      activedominio={dominio}
      activeTag={tag}
    />
  );
}
