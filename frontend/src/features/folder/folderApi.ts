import { api } from "@/services/api";
import type { Folder } from "./folder.types";

export const folderApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getFolders: builder.query<Folder[], void>({
      query: () => ({
        url: "folders/",
        method: "GET",
      }),
      providesTags: ["Folder"],
    }),

    addFolder: builder.mutation({
      query: (value) => ({
        url: "folders/",
        method: "POST",
        body: value,
      }),
      invalidatesTags: ["Folder"],
    }),

    getFolderById: builder.query({
      query: (id) => ({
        url: `folders/${id}`,
        method: "POST",
      }),
      providesTags: ["Folder"],
    }),

    updateFolderById: builder.mutation({
      query: ({ id, value }) => ({
        url: `folders/${id}`,
        method: "POST",
        body: { value },
      }),
      invalidatesTags: ["Folder"],
    }),

    deleteFolderById: builder.mutation({
      query: (id) => ({
        url: `folders/${id}`,
        method: "DELETE",
      }),
    }),
  }),
});

export const {
  useGetFoldersQuery,
  useAddFolderMutation,
  useGetFolderByIdQuery,
  useUpdateFolderByIdMutation,
  useDeleteFolderByIdMutation,
} = folderApi;
