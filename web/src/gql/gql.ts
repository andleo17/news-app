/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n    query GetCategories {\n      categories {\n        slug\n        name\n      }\n    }\n  ": typeof types.GetCategoriesDocument,
    "\n    query GetMainArticle(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        description\n        updatedAt\n        category {\n          slug\n          name\n        }\n        author {\n          fullName\n        }\n        cover {\n          url\n          alternativeText\n          caption\n        }\n      }\n    }\n  ": typeof types.GetMainArticleDocument,
    "\n    query GetFeaturedArticles(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        updatedAt\n        category {\n          slug\n          name\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  ": typeof types.GetFeaturedArticlesDocument,
    "\n    query GetRelatedArticles(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        category {\n          slug\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  ": typeof types.GetRelatedArticlesDocument,
    "\n    query GetArticle($articlesFilters: ArticleFiltersInput) {\n      articles(filters: $articlesFilters) {\n        slug\n        title\n        description\n        publishedAt\n        blocks {\n          __typename\n          ... on ComponentSharedRichText {\n            body\n          }\n\n          ... on ComponentSharedQuote {\n            title\n            body\n          }\n        }\n        author {\n          fullName\n        }\n        category {\n          name\n          slug\n        }\n        cover {\n          url\n          alternativeText\n          caption\n        }\n      }\n    }\n  ": typeof types.GetArticleDocument,
    "\n    query GetArticlesByCategory(\n      $articlesFilters: ArticleFiltersInput\n      $articlesSort: [String]\n    ) {\n      articles(filters: $articlesFilters, sort: $articlesSort) {\n        slug\n        title\n        updatedAt\n        category {\n          slug\n          name\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  ": typeof types.GetArticlesByCategoryDocument,
    "\n    query GetArticles(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        updatedAt\n        category {\n          slug\n          name\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  ": typeof types.GetArticlesDocument,
};
const documents: Documents = {
    "\n    query GetCategories {\n      categories {\n        slug\n        name\n      }\n    }\n  ": types.GetCategoriesDocument,
    "\n    query GetMainArticle(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        description\n        updatedAt\n        category {\n          slug\n          name\n        }\n        author {\n          fullName\n        }\n        cover {\n          url\n          alternativeText\n          caption\n        }\n      }\n    }\n  ": types.GetMainArticleDocument,
    "\n    query GetFeaturedArticles(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        updatedAt\n        category {\n          slug\n          name\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  ": types.GetFeaturedArticlesDocument,
    "\n    query GetRelatedArticles(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        category {\n          slug\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  ": types.GetRelatedArticlesDocument,
    "\n    query GetArticle($articlesFilters: ArticleFiltersInput) {\n      articles(filters: $articlesFilters) {\n        slug\n        title\n        description\n        publishedAt\n        blocks {\n          __typename\n          ... on ComponentSharedRichText {\n            body\n          }\n\n          ... on ComponentSharedQuote {\n            title\n            body\n          }\n        }\n        author {\n          fullName\n        }\n        category {\n          name\n          slug\n        }\n        cover {\n          url\n          alternativeText\n          caption\n        }\n      }\n    }\n  ": types.GetArticleDocument,
    "\n    query GetArticlesByCategory(\n      $articlesFilters: ArticleFiltersInput\n      $articlesSort: [String]\n    ) {\n      articles(filters: $articlesFilters, sort: $articlesSort) {\n        slug\n        title\n        updatedAt\n        category {\n          slug\n          name\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  ": types.GetArticlesByCategoryDocument,
    "\n    query GetArticles(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        updatedAt\n        category {\n          slug\n          name\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  ": types.GetArticlesDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetCategories {\n      categories {\n        slug\n        name\n      }\n    }\n  "): (typeof documents)["\n    query GetCategories {\n      categories {\n        slug\n        name\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetMainArticle(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        description\n        updatedAt\n        category {\n          slug\n          name\n        }\n        author {\n          fullName\n        }\n        cover {\n          url\n          alternativeText\n          caption\n        }\n      }\n    }\n  "): (typeof documents)["\n    query GetMainArticle(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        description\n        updatedAt\n        category {\n          slug\n          name\n        }\n        author {\n          fullName\n        }\n        cover {\n          url\n          alternativeText\n          caption\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetFeaturedArticles(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        updatedAt\n        category {\n          slug\n          name\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  "): (typeof documents)["\n    query GetFeaturedArticles(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        updatedAt\n        category {\n          slug\n          name\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetRelatedArticles(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        category {\n          slug\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  "): (typeof documents)["\n    query GetRelatedArticles(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        category {\n          slug\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetArticle($articlesFilters: ArticleFiltersInput) {\n      articles(filters: $articlesFilters) {\n        slug\n        title\n        description\n        publishedAt\n        blocks {\n          __typename\n          ... on ComponentSharedRichText {\n            body\n          }\n\n          ... on ComponentSharedQuote {\n            title\n            body\n          }\n        }\n        author {\n          fullName\n        }\n        category {\n          name\n          slug\n        }\n        cover {\n          url\n          alternativeText\n          caption\n        }\n      }\n    }\n  "): (typeof documents)["\n    query GetArticle($articlesFilters: ArticleFiltersInput) {\n      articles(filters: $articlesFilters) {\n        slug\n        title\n        description\n        publishedAt\n        blocks {\n          __typename\n          ... on ComponentSharedRichText {\n            body\n          }\n\n          ... on ComponentSharedQuote {\n            title\n            body\n          }\n        }\n        author {\n          fullName\n        }\n        category {\n          name\n          slug\n        }\n        cover {\n          url\n          alternativeText\n          caption\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetArticlesByCategory(\n      $articlesFilters: ArticleFiltersInput\n      $articlesSort: [String]\n    ) {\n      articles(filters: $articlesFilters, sort: $articlesSort) {\n        slug\n        title\n        updatedAt\n        category {\n          slug\n          name\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  "): (typeof documents)["\n    query GetArticlesByCategory(\n      $articlesFilters: ArticleFiltersInput\n      $articlesSort: [String]\n    ) {\n      articles(filters: $articlesFilters, sort: $articlesSort) {\n        slug\n        title\n        updatedAt\n        category {\n          slug\n          name\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  "];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n    query GetArticles(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        updatedAt\n        category {\n          slug\n          name\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  "): (typeof documents)["\n    query GetArticles(\n      $articlesFilters: ArticleFiltersInput\n      $articlesPagination: PaginationArg\n      $articlesSort: [String]\n    ) {\n      articles(\n        filters: $articlesFilters\n        pagination: $articlesPagination\n        sort: $articlesSort\n      ) {\n        slug\n        title\n        updatedAt\n        category {\n          slug\n          name\n        }\n        cover {\n          url\n          alternativeText\n        }\n      }\n    }\n  "];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;