import {client} from "@/lib/api/client/aspidaClient";

export const getContents = async () => {
    const res = await client.v1.contents.get()
    if (res.status !== 200) {
        throw new Error(`Failed to fetch contents: ${res.status}`);
    }

    return res.body ?? [];
}
