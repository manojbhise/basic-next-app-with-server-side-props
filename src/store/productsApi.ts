import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://jsonplaceholder.typicode.com" }),
  endpoints: (builder) => ({
    getTodos: builder.query<any[], void>({
      query: () => "/todos",
    }),
    getProducts: builder.query<any[], void>({
      query: () => "/posts",
    }),
  }),
});

export const { useGetTodosQuery, useGetProductsQuery } = productsApi;
