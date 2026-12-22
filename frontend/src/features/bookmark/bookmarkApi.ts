import { api } from "@/services/api";

export const bookmarkApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getAllBookmarks: builder.query({
      query: (data) => ({
        url: "bookmarks/",
        method: "GET",
      }),

      providesTags: ["Bookmark"],
    }),

    createNewBookmark: builder.mutation({
      query: (value) => ({
        url: "bookmarks/",
        method: "POST",
        body: value,
      }),
    }),
  }),
});
