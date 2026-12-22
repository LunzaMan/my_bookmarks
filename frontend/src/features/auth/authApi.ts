import { api } from "@/services/api";

export const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    registerUser: builder.mutation({
      query: (value) => ({
        url: "users",
        method: "POST",
        body: value,
      }),
      invalidatesTags: ["User"],
    }),

    loginUser: builder.mutation({
      query: (value) => ({
        url: "users/login",
        method: "POST",
        body: value,
      }),

      invalidatesTags: ["User"],
    }),

    getUser: builder.query({
      query: (data) => ({
        url: "users/profile",
        method: "GET",
      }),

      providesTags: ["User"],
    }),

    logoutUser: builder.mutation({
      query: () => ({
        url: "users/logout",
        method: "POST",
      }),
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useLoginUserMutation,
  useGetUserQuery,
  useLogoutUserMutation,
} = authApi;
