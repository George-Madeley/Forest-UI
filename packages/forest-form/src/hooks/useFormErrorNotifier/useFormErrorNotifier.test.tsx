import NotiProvider from "@forest/ui/providers/NotiProvider";
import { PropsWithChildren } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { describe, expect, it } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
  within,
} from "../../../tests/utils/render";
import FormTextField from "../../components/FormTextField";
import FormSeverityProvider, {
  createFormSeverityStore,
  FormSeverityStore,
} from "../../providers/FormSeverityProvider";
import useFormErrorNotifier, {
  UseFormErrorNotifierOptions,
} from "./useFormErrorNotifier";

/** The form's values. */
interface Values {
  /** The device's name. */
  hostname: string;
  /** The Wi-Fi settings. */
  wifi: {
    /** The network's name. */
    ssid: string;
    /** The radio's channel. */
    channel: string;
  };
}

/**
 * A settings form that lists its errors in notifications on submit.
 *
 * @param props - The component props.
 * @param props.options - The notifier's options.
 * @returns The form.
 */
function SettingsForm({
  options,
}: {
  /** The notifier's options. */
  options?: UseFormErrorNotifierOptions<Values>;
}) {
  /** The form. */
  const methods = useForm<Values>({
    defaultValues: { hostname: "", wifi: { ssid: "", channel: "13" } },
  });
  /** Lists the errors. */
  const notify = useFormErrorNotifier<Values>({
    control: methods.control,
    ...options,
  });
  return (
    <FormProvider {...methods}>
      <form
        aria-label="Settings"
        onSubmit={methods.handleSubmit(() => {}, notify)}
      >
        <FormTextField
          control={methods.control}
          info={null}
          label="SSID"
          name="wifi.ssid"
          rules={{ required: "Enter the SSID" }}
        />
        <FormTextField
          control={methods.control}
          info={null}
          label="Channel"
          name="wifi.channel"
        />
        <FormTextField
          control={methods.control}
          info={null}
          label="Hostname"
          name="hostname"
          rules={{ required: "Enter a hostname" }}
        />
        <button type="submit">Save</button>
        <button onClick={() => notify()} type="button">
          Check
        </button>
      </form>
    </FormProvider>
  );
}

/**
 * Renders the form with a severity store and notifications.
 *
 * @param store - The severity store.
 * @param options - The notifier's options.
 * @returns The render result.
 */
const renderSettings = (
  store: FormSeverityStore,
  options?: UseFormErrorNotifierOptions<Values>
) =>
  renderWithProviders(<SettingsForm options={options} />, {
    /**
     * Wraps the form in the providers.
     *
     * @param props - The component props.
     * @param props.children - The form.
     * @returns The providers.
     */
    wrapper: ({ children }: PropsWithChildren) => (
      <NotiProvider>
        <FormSeverityProvider store={store}>{children}</FormSeverityProvider>
      </NotiProvider>
    ),
  });

describe("useFormErrorNotifier", () => {
  it("lists the errors and warnings in page order, and reveals a field", async () => {
    /** The severity store. */
    const store = createFormSeverityStore();
    store.set("wifi.channel", {
      severity: "warning",
      message: "Not allowed in the US",
    });
    store.set("hostname", { severity: "info", message: "Left out" });
    /** The render result. */
    const { baseElement } = renderSettings(store);

    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    /** The errors' notification. */
    const errors = (await screen.findByText("2 fields have errors"))
      .parentElement!;
    expect(
      within(within(errors).getByRole("list"))
        .getAllByRole("button")
        .map((button) => button.textContent)
    ).toEqual(["SSID: Enter the SSID", "Hostname: Enter a hostname"]);
    expect(
      screen.getByText("1 field has a warning").parentElement
    ).toHaveTextContent("Channel: Not allowed in the US");
    expect(screen.queryByText(/has a note/)).toBeNull();
    await expectNoA11yViolations(baseElement);

    await userEvent.click(
      within(errors).getByRole("button", { name: "Hostname: Enter a hostname" })
    );
    expect(screen.getByRole("textbox", { name: "Hostname" })).toHaveFocus();
  });

  it("replaces its notifications each time", async () => {
    renderSettings(createFormSeverityStore());

    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await screen.findByText("2 fields have errors");
    await userEvent.type(screen.getByRole("textbox", { name: "SSID" }), "home");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(await screen.findByText("1 field has an error")).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.queryByText("2 fields have errors")).toBeNull()
    );
  });

  it("reads the form's errors when given none, and takes its options", async () => {
    /** The severity store. */
    const store = createFormSeverityStore();
    store.set("wifi.channel", { severity: "info", message: "Auto" });
    store.set("root.server", { severity: "info", message: "Saved offline" });
    renderSettings(store, {
      /** Lists a field by its name, in capitals. */
      getLabel: (name) => name.toUpperCase(),
      severities: ["info"],
      /** Titles a notification by its severity and count. */
      title: (severity, count) => `${severity} × ${count}`,
    });

    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await screen.findByText("error × 2");
    await userEvent.click(screen.getByRole("button", { name: "Check" }));

    /** The notes' notification. */
    const notes = (await screen.findByText("info × 2")).parentElement!;
    expect(
      within(notes).getByRole("button", { name: "WIFI.CHANNEL: Auto" })
    ).toBeInTheDocument();
    expect(within(notes).getByText("Saved offline").tagName).toBe("LI");
    expect(await screen.findByText("error × 2")).toBeInTheDocument();
  });

  it("closes its notifications when there is nothing to list", async () => {
    renderSettings(createFormSeverityStore());

    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await screen.findByText("2 fields have errors");
    await userEvent.type(screen.getByRole("textbox", { name: "SSID" }), "a");
    await userEvent.type(
      screen.getByRole("textbox", { name: "Hostname" }),
      "b"
    );
    await act(async () => {
      await userEvent.click(screen.getByRole("button", { name: "Save" }));
    });

    await waitFor(() =>
      expect(screen.queryByText(/fields? ha(s|ve)/)).toBeNull()
    );
  });
});

describe("useFormErrorNotifier without the form", () => {
  it("throws without control or a FormProvider", () => {
    expect(() =>
      renderWithProviders(
        <NotiProvider>
          <Bare />
        </NotiProvider>
      )
    ).toThrow("useFormErrorNotifier needs the form's control");
  });

  it("takes the control from the FormProvider", async () => {
    renderWithProviders(
      <NotiProvider>
        <ProvidedForm />
      </NotiProvider>
    );

    await userEvent.click(screen.getByRole("button", { name: "Check" }));

    expect(await screen.findByText("1 field has an error")).toBeInTheDocument();
  });
});

/**
 * Calls the hook outside a form.
 *
 * @returns Nothing.
 */
function Bare() {
  useFormErrorNotifier();
  return null;
}

/**
 * Lists the errors of the form in its `FormProvider`.
 *
 * @returns A button.
 */
function CheckButton() {
  /** Lists the errors. */
  const notify = useFormErrorNotifier();
  return (
    <button onClick={() => notify()} type="button">
      Check
    </button>
  );
}

/**
 * A form with an error, and a button inside its `FormProvider`.
 *
 * @returns The form.
 */
function ProvidedForm() {
  /** The form. */
  const methods = useForm<Values>({
    defaultValues: { hostname: "", wifi: { ssid: "", channel: "" } },
    errors: { hostname: { type: "required", message: "Enter a hostname" } },
  });
  return (
    <FormProvider {...methods}>
      <CheckButton />
    </FormProvider>
  );
}
