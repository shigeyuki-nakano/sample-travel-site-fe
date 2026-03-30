import { Listing } from "@/types/listing";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

interface ContentsListResponse {
  contents: Listing[];
}

export async function getContents(): Promise<Listing[]> {
  const res = await fetch(`${API_BASE_URL}/v1/contents`, {
    // next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch contents: ${res.status} ${res.statusText}`);
  }

  const data: ContentsListResponse = await res.json();
  return data.contents ?? [];
}
