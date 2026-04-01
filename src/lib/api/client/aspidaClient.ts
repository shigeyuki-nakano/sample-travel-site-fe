import api from "@/lib/api/aspida/$api"
import aspida, {FetchConfig} from "@aspida/fetch"

const fetchConfig: FetchConfig = {
    baseURL: process.env.GATSBY_API_ENDPOINT,
}

export const client = api<FetchConfig>(aspida(fetch, fetchConfig))
