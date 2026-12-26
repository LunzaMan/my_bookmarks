import { api } from "@/services/api";
import type { Bookmark } from "./bookmark.types";

export const bookmarkApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getBookmarks: builder.query<Bookmark[], void>({
      query: () => ({
        url: "bookmarks/",
        method: "GET",
      }),

      providesTags: ["Bookmark"],
    }),

    createBookmark: builder.mutation({
      query: (value) => ({
        url: "bookmarks/",
        method: "POST",
        body: value,
      }),
      invalidatesTags: ["Bookmark"],
    }),

    getBookmarkById: builder.query({
      query: (id) => ({
        url: `/bookmarks/${id}`,
        method: "GET",
      }),
      providesTags: ["Bookmark"],
    }),

    updateBookmarkById: builder.mutation({
      query: ({ id, value }) => ({
        url: `/bookmarks/${id}`,
        method: "PUT",
        body: { value },
      }),
      invalidatesTags: ["Bookmark"],
    }),

    deleteBookmarkById: builder.mutation({
      query: (id) => ({
        url: `/bookmarks/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Bookmark"],
    }),
  }),
});

export const {
  useGetBookmarksQuery,
  useCreateBookmarkMutation,
  useGetBookmarkByIdQuery,
  useUpdateBookmarkByIdMutation,
  useDeleteBookmarkByIdMutation,
} = bookmarkApi;
