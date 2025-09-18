import { config } from '@/config';
import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  NormalizedCacheObject,
} from '@apollo/client';

const createApolloClient = (): ApolloClient<NormalizedCacheObject> => {
  return new ApolloClient({
    link: new HttpLink({
      uri: config?.API_URL,
      credentials: 'same-origin',
    }),
    cache: new InMemoryCache(),
  });
};

export const apolloClient = createApolloClient();
