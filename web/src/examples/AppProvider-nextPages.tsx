import NextAppProvider from "@forest/ui/providers/AppProvider/NextAppProviderPages";
import { PropsWithChildren } from "react";

import theme from "~/theme";

export default function RootLayout({ children }: Readonly<PropsWithChildren>) {
  return (
    <html lang="en">
      <body>
        <NextAppProvider theme={theme}>{children}</NextAppProvider>
      </body>
    </html>
  );
}
