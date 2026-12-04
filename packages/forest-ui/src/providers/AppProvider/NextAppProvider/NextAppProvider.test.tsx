import { createTheme } from "@mui/material/styles";
import { useRouter } from "next/compat/router.js";
import { describe, expect, it, vi } from "vitest";

import { render, screen } from "../../../../tests/utils/render";
import NextAppProvider from "./NextAppProvider";

vi.mock("next/compat/router.js", () => ({ useRouter: vi.fn() }));
vi.mock("../NextAppProviderApp", () => ({
  /**
   * Stands in for the App Router adapter.
   *
   * @returns A marker.
   */
  default: () => <p>app router</p>,
}));
vi.mock("../NextAppProviderPages", () => ({
  /**
   * Stands in for the Pages Router adapter.
   *
   * @returns A marker.
   */
  default: () => <p>pages router</p>,
}));

describe("NextAppProvider", () => {
  it("uses the App Router adapter when there is no Pages Router", () => {
    vi.mocked(useRouter).mockReturnValue(null);

    render(<NextAppProvider theme={createTheme()} />);

    expect(screen.getByText("app router")).toBeInTheDocument();
  });

  it("uses the Pages Router adapter inside the Pages Router", () => {
    vi.mocked(useRouter).mockReturnValue(
      {} as NonNullable<ReturnType<typeof useRouter>>
    );

    render(<NextAppProvider theme={createTheme()} />);

    expect(screen.getByText("pages router")).toBeInTheDocument();
  });
});
