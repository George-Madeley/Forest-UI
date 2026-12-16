import NotiProvider from "@forest/ui/providers/NotiProvider";
import { PropsWithChildren, useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

import { expectNoA11yViolations } from "../../../tests/utils/axe";
import {
  act,
  renderHook,
  renderWithProviders,
  screen,
  userEvent,
  waitFor,
} from "../../../tests/utils/render";
import FormTextField from "../../components/FormTextField";
import { FormFieldDefinitions } from "../../utils/formFields";
import { FieldSeverityEntry } from "../../utils/formSeverityStore";
import useFormSeverity, { FormSeverityName } from "../useFormSeverity";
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

/** The form's fields, all on the current page. */
const settingsFields: FormFieldDefinitions<Values> = {
  "wifi.ssid": { label: "SSID" },
  "wifi.channel": { label: "Channel" },
  hostname: { label: "Device name" },
};

/**
 * SettingsForm props.
 */
interface SettingsFormProps {
  /** The notifier's options. */
  options?: Partial<UseFormErrorNotifierOptions<Values>>;
  /** The form's fields. */
  fields?: FormFieldDefinitions<Values>;
  /** Severities to set as the form mounts. */
  severities?: [FormSeverityName<Values>, FieldSeverityEntry][];
}

/**
 * A settings form that notifies its errors on submit. Its hostname field
 * is on a page of its own, shown until "Wi-Fi" is pressed.
 *
 * @param props - The component props.
 * @param props.fields - The form's field definitions.
 * @param props.options - Options of the notifier.
 * @param props.severities - Severities to set on the fields.
 * @returns The form.
 */
function SettingsForm({
  fields = settingsFields,
  options,
  severities = [],
}: SettingsFormProps) {
  /** The form. */
  const methods = useForm<Values>({
    defaultValues: { hostname: "", wifi: { ssid: "", channel: "13" } },
  });
  /** Sets the severities. */
  const { setSeverity } = useFormSeverity({ control: methods.control });
  /** Whether the hostname's page shows. */
  const [devicePage, setDevicePage] = useState(true);
  /** Notifies the errors. */
  const notify = useFormErrorNotifier<Values>({
    control: methods.control,
    fields,
    ...options,
  });

  useEffect(() => {
    severities.forEach(([name, { severity, message }]) =>
      setSeverity(name, severity, message)
    );
  }, [setSeverity, severities]);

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
        {devicePage && (
          <FormTextField
            control={methods.control}
            info={null}
            label="Device name"
            name="hostname"
            rules={{ required: "Enter a hostname" }}
          />
        )}
        <button type="submit">Save</button>
        <button onClick={() => notify()} type="button">
          Check
        </button>
        <button onClick={() => setDevicePage(false)} type="button">
          Wi-Fi
        </button>
      </form>
    </FormProvider>
  );
}

/**
 * Renders the form with notifications.
 *
 * @param props - The form's props.
 * @param navigate - The stub router's `navigate`.
 * @param maxSnack - The most notifications on screen.
 * @returns The render result.
 */
const renderSettings = (
  props: SettingsFormProps = {},
  navigate = vi.fn(),
  maxSnack = 10
) =>
  renderWithProviders(<SettingsForm {...props} />, {
    router: { navigate },
    /**
     * Wraps the form in a `NotiProvider`.
     *
     * @param wrapperProps - The component props.
     * @param wrapperProps.children - The form.
     * @returns The provider.
     */
    wrapper: ({ children }: PropsWithChildren) => (
      <NotiProvider maxSnack={maxSnack}>{children}</NotiProvider>
    ),
  });

/**
 * The text of the notifications on screen, from the top: the newest first.
 *
 * @returns Each notification's text.
 */
const notifications = () =>
  [...document.querySelectorAll(".ForestNotiAlert-root .MuiAlert-message")]
    .map((message) => message.textContent)
    .reverse();

describe("useFormErrorNotifier", () => {
  it("notifies each field, errors then warnings in page order, and reveals one", async () => {
    /** The render result. */
    const { baseElement } = renderSettings({
      severities: [
        ["wifi.channel", { severity: "warning", message: "Not in the US" }],
        ["hostname", { severity: "info", message: "Left out" }],
      ],
    });

    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() =>
      expect(notifications()).toEqual([
        "SSID: Enter the SSID",
        "Device name: Enter a hostname",
        "Channel: Not in the US",
      ])
    );
    await expectNoA11yViolations(baseElement);
    await userEvent.click(
      screen.getByRole("button", { name: "Device name: Enter a hostname" })
    );
    expect(screen.getByRole("textbox", { name: "Device name" })).toHaveFocus();
  });

  it("keeps the first fields on screen when they don't all fit", async () => {
    renderSettings(
      {
        severities: [
          ["wifi.channel", { severity: "warning", message: "Not in the US" }],
        ],
      },
      vi.fn(),
      2
    );

    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() =>
      expect(notifications().sort()).toEqual([
        "Device name: Enter a hostname",
        "SSID: Enter the SSID",
      ])
    );
  });

  it("replaces its notifications each time", async () => {
    renderSettings();

    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(notifications()).toHaveLength(2));
    await userEvent.type(screen.getByRole("textbox", { name: "SSID" }), "home");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() =>
      expect(notifications()).toEqual(["Device name: Enter a hostname"])
    );
  });

  it("reads the form's errors when given none, and takes its options", async () => {
    /** The options per severity. */
    const notiOptions = vi.fn(() => ({ autoHideDuration: 5000 }));
    renderSettings({
      severities: [
        ["wifi.channel", { severity: "info", message: "Auto" }],
        ["root", { severity: "info", message: "Saved offline" }],
      ],
      options: {
        notiOptions,
        /** Shows the field's name. */
        renderAction: ({ name }) => <span>{name}</span>,
        /** Puts the severity first. */
        renderMessage: ({ label, message, reveal, severity }) => (
          <span>
            {severity} {label} {message} {reveal ? "↗" : ""}
          </span>
        ),
        severities: ["info"],
      },
    });

    await userEvent.click(screen.getByRole("button", { name: "Check" }));

    await waitFor(() =>
      expect(notifications()).toEqual([
        "info Channel Auto ↗",
        "info root Saved offline ",
      ])
    );
    expect(screen.getByText("wifi.channel")).toBeInTheDocument();
    expect(notiOptions).toHaveBeenCalledWith("info");
  });

  it("takes the user to a field on another page", async () => {
    /** The stub router's navigate. */
    const navigate = vi.fn();
    renderSettings(
      {
        severities: [["hostname", { severity: "warning", message: "Taken" }]],
        fields: {
          ...settingsFields,
          hostname: { label: "Device name", route: "/device" },
          "wifi.ssid": { label: "SSID", route: "/" },
        },
      },
      navigate
    );

    await userEvent.click(screen.getByRole("button", { name: "Wi-Fi" }));
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await userEvent.click(
      await screen.findByRole("button", { name: /^Device name:/ })
    );
    expect(navigate).toHaveBeenCalledWith("/device#hostname");
    await userEvent.click(
      screen.getByRole("button", { name: "SSID: Enter the SSID" })
    );

    expect(navigate).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("textbox", { name: "SSID" })).toHaveFocus();
  });

  it("orders fields off the page as they are defined", async () => {
    renderSettings({
      severities: [
        ["wifi.channel", { severity: "warning", message: "Not in the US" }],
        ["hostname", { severity: "warning", message: "Taken" }],
      ],
      fields: {
        hostname: { label: "Device name" },
        "wifi.channel": { label: "Channel" },
        "wifi.ssid": { label: "SSID" },
      },
      options: { severities: ["warning"] },
    });

    await userEvent.click(screen.getByRole("button", { name: "Wi-Fi" }));
    await userEvent.click(screen.getByRole("button", { name: "Check" }));

    await waitFor(() =>
      expect(notifications()).toEqual([
        "Channel: Not in the US",
        "Device name: Taken",
      ])
    );
  });

  it("warns of a field whose label differs from its definition", async () => {
    /** The console's warnings. */
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    renderSettings({
      fields: {
        ...settingsFields,
        "wifi.ssid": { label: "Network name" },
      },
    });

    await waitFor(() =>
      expect(warn).toHaveBeenCalledWith(
        '@forest/form: "wifi.ssid" is labelled "SSID", but its definition says "Network name"'
      )
    );
    warn.mockRestore();
  });

  it("closes its notifications on a successful submit", async () => {
    renderSettings();

    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(notifications()).toHaveLength(2));
    await userEvent.type(screen.getByRole("textbox", { name: "SSID" }), "a");
    await userEvent.type(
      screen.getByRole("textbox", { name: "Device name" }),
      "b"
    );
    await act(async () => {
      await userEvent.click(screen.getByRole("button", { name: "Save" }));
    });

    await waitFor(() => expect(notifications()).toEqual([]));
  });
});

describe("useFormErrorNotifier's fields", () => {
  it("checks them against the values of control", () => {
    /** The hook's result. */
    const { result } = renderHook(
      () => {
        /** A form with a field whose value is an object. */
        const { control } = useForm<{
          /** The site's name. */
          name: string;
          /** Its position, one field. */
          position: {
            /** Latitude. */
            lat: number;
            /** Longitude. */
            lng: number;
          };
        }>();
        useFormErrorNotifier({
          control,
          // @ts-expect-error -- position's parts without objectFields
          fields: { name: { label: "Name" }, position: { label: "Position" } },
        });
        return useFormErrorNotifier({
          control,
          objectFields: ["position"],
          fields: { name: { label: "Name" }, position: { label: "Position" } },
        });
      },
      { wrapper: NotiProvider }
    );

    expect(result.current).toBeTypeOf("function");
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

    await waitFor(() =>
      expect(notifications()).toEqual(["Device name: Enter a hostname"])
    );
  });
});

/**
 * Calls the hook outside a form.
 *
 * @returns Nothing.
 */
function Bare() {
  useFormErrorNotifier({ fields: settingsFields });
  return null;
}

/**
 * Notifies the errors of the form in its `FormProvider`.
 *
 * @returns A button.
 */
function CheckButton() {
  /** Notifies the errors. */
  const notify = useFormErrorNotifier({ fields: settingsFields });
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
