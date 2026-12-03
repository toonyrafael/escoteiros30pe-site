import { connection } from "next/server";
import { DocumentBrowser } from "@/components/documentBrowser";
import { getDownloads } from "@/utils/Downloads";

export async function DocumentLoader() {
  await connection();
  const files = await getDownloads();
  return <DocumentBrowser files={files} />;
}