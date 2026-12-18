// import { api } from "../api";
//
// export const authApi = api.injectEndpoints({
//   endpoints: (builder) => ({
//     registerUser: builder.mutation({
//       query: (value) => ({
//         url: "user",
//         method: "POST",
//         body: value,
//       }),
//       invalidatesTags: ["User"],
//     }),
//
//     loginUser: builder.mutation({
//       query: (value) => ({
//         url: "user/login",
//         method: "POST",
//         body: value,
//       }),
//
//       invalidatesTags: ["User"],
//     }),
//
//     getUser: builder.query({
//       query: (data) => ({
//         url: "profile",
//         method: "GET",
//       }),
//
//       providesTags: ["User"],
//     }),
//   }),
// });
//
// export const {
//   useRegisterUserMutation,
//   useLoginUserMutation,
//   useGetUserQuery,
// } = authApi;
