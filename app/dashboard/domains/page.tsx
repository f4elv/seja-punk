import { getDomains } from "@/lib/queries/domain";
import DomainsClient from "./domains-client";

export default async function DomainsPage() {
  const domains = await getDomains();
  return <DomainsClient domains={domains} />;
}
