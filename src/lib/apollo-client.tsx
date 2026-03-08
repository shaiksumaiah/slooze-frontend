'use client';

import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client/core/index.js';
import { ApolloProvider } from '@apollo/client/react/index.js';
import { setContext } from '@apollo/client/link/context/index.js';
import Cookies from 'js-cookie';

const httpLink = createHttpLink({
    uri: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5822/graphql',
});

const authLink = setContext((_, { headers }) => {
    const token = Cookies.get('auth_token');
    return {
        headers: {
            ...headers,
            authorization: token ? `Bearer ${token}` : '',
        },
    };
});

const client = new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache({
        addTypename: false
    }),
});

export function ApolloWrapper({ children }: { children: React.ReactNode }) {
    return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
