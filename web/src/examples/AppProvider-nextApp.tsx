import NextPagesProvider from "@forest/ui/providers/AppProvider/NextAppProviderPages";
import { PropsWithChildren } from "react";

import theme from "~/theme";

export default function RootLayout({ children }: Readonly<PropsWithChildren>) {
  return (
    <html lang="en">
      <body>
        <NextPagesProvider theme={theme}>{children}</NextPagesProvider>
      </body>
    </html>
  );
}
