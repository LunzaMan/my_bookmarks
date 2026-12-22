import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const apiUrl = import.meta.env.VITE_BASE_URL;
const baseQuery = fetchBaseQuery({
  baseUrl: apiUrl,
  credentials: "include",
});

export const api = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["User", "Bookmark", "Note", "Folder"],
  endpoints: (builder) => ({}),
});
