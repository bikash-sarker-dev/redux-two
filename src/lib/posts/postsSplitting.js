const { postApi } = require("./postsSlice");

const addedApi = postApi.injectEndpoints({
  endpoints: (build) => ({
    getPostApi: build.query({
      query: () => "/posts",
    }),
    getSinglePostApi: build.query({
      query: (id) => `/posts/${id}`,
    }),
  }),
});

export const { useGetPostApiQuery, useGetSinglePostApiQuery } = addedApi;
