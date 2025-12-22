export const PATH_KEYS = {
  ARTICLES: "articles",
  REVIEW_ID: "reviewId",
};

export const PATHS = {
  HOME: "/",
  REVIEW_DETAILS: `${PATH_KEYS.ARTICLES}/:${PATH_KEYS.REVIEW_ID}`,
};
