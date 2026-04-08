import {client} from "@/lib/api/client/aspidaClient";

export const postLike = async (contentId: number) => {
    const res = await client.v1.contents._contentId(contentId).like.post()
    if (res.status !== 201) {
        throw new Error(`Failed to post like: ${res.status}`);
    }
}

export const deleteLike = async (contentId: number) => {
    const res = await client.v1.contents._contentId(contentId).like.delete()
    if (res.status !== 204) {
        throw new Error(`Failed to delete like: ${res.status}`);
    }
}
