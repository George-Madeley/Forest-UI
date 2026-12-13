import type { Weekday } from "@forest/ui/components/WeekdayPicker";
import { useForm } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";

import { FormIpAddressField, FormOtpField, FormWeekdayPicker } from "../src";
import { expectNoA11yViolations } from "./utils/axe";
import { renderWithProviders, screen, userEvent } from "./utils/render";

/** The schedule form's values. */
interface Schedule {
  /** The server the schedule reports to. */
  server: string;
  /** The days it runs. */
  days: Weekday[];
  /** The code that confirms the change. */
  code: string;
}

/**
 * A schedule form built from the Forest UI field wrappers.
 *
 * @param props - The component props.
 * @param props.onSave - Called with the values when the form is valid.
 * @returns The form.
 */
function ScheduleForm({ onSave }: { onSave: (values: Schedule) => void }) {
  /** The form. */
  const { control, handleSubmit } = useForm<Schedule>({
    defaultValues: { server: "", days: [], code: "" },
  });

  return (
    <form aria-label="Schedule" onSubmit={handleSubmit(onSave)}>
      <FormIpAddressField
        control={control}
        info={null}
        label="Server"
        name="server"
        rules={{ required: "Enter the server's address" }}
      />
      <FormWeekdayPicker
        control={control}
        info={null}
        label="Days"
        name="days"
        rules={{
          /** Fails with "Pick a day" for the value it rejects. */
          validate: (days) => days.length > 0 || "Pick a day",
        }}
      />
      <FormOtpField
        control={control}
        info={null}
        label="Code"
        length={4}
        name="code"
        rules={{ minLength: { value: 4, message: "Enter all 4 digits" } }}
      />
      <button type="submit">Save</button>
    </form>
  );
}

describe("Forest UI field wrappers in a form", () => {
  it("focuses the first invalid field, including groups, then saves", async () => {
    /** Records the saved values. */
    const onSave = vi.fn();
    /** The render result. */
    const { container } = renderWithProviders(<ScheduleForm onSave={onSave} />);
    /** The server's input. */
    const server = screen.getByRole("textbox", { name: "Server" });

    await userEvent.type(server, "10.0");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(server).toHaveFocus();
    expect(server).toHaveAccessibleDescription(
      "Error Enter a valid IPv4 address"
    );
    expect(
      screen.getByRole("group", { name: "Days" })
    ).toHaveAccessibleDescription("Error Pick a day");
    await expectNoA11yViolations(container);

    await userEvent.type(server, ".0.1");
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(screen.getByRole("button", { name: "Monday" })).toHaveFocus();

    await userEvent.click(screen.getByRole("button", { name: "Monday" }));
    await userEvent.type(
      screen.getByRole("textbox", { name: "Character 1 of 4" }),
      "1234"
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(onSave).toHaveBeenCalledWith(
      { server: "10.0.0.1", days: ["monday"], code: "1234" },
      expect.anything()
    );
  });
});
