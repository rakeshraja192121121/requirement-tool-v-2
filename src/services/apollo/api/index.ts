import { DocumentNode } from 'graphql';
import { apolloClient } from '@/services/apollo';

export async function callQuery<T, V = {}>(
  query: DocumentNode,
  variables?: V,
  fetchPolicy: 'cache-first' | 'no-cache' = 'cache-first'
): Promise<T> {
  const { data } = await apolloClient.query<T, any>({
    query,
    variables,
    fetchPolicy,
  });
  return data;
}

export async function callMutation<T, V = {}>(
  mutation: DocumentNode,
  variables?: V
): Promise<T> {
  const { data } = await apolloClient.mutate<T, any>({ mutation, variables });
  return data as T;
}
