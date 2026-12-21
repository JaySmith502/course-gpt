'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { type ThemeProviderProps } from 'next-themes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SessionProvider } from 'next-auth/react';
import { NextUIProvider } from '@nextui-org/react';

const queryClient = new QueryClient();

export function Providers({ children, ...props }: ThemeProviderProps & { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <NextThemesProvider {...props}>
        <SessionProvider>
          <NextUIProvider>
            {children}
          </NextUIProvider>
        </SessionProvider>
      </NextThemesProvider>
    </QueryClientProvider>
  );
}
