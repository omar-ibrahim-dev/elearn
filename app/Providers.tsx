"use client";

import { useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { MantineProvider } from "@mantine/core";
import { theme } from "@/theme";
import { MSWProvider } from "./mocks/MSWProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <MSWProvider>
        <MantineProvider theme={theme} forceColorScheme="light">
          {children}
        </MantineProvider>
      </MSWProvider>
    </QueryClientProvider>
  );
}
