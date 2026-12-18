import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query";

const apiUrl = import.meta.env.VITE_API_URL;
const baseQuery = fetchBaseQuery({ baseUrl: apiUrl });

export const api = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["User", "Bookmark", "Note", "Folder"],
  endpoints: (builder) => ({}),
});
