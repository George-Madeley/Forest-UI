"use client";
import FormPhoneField from "@forest/form/components/FormPhoneField";
import { isValidPhone } from "@forest/ui/components/PhoneField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface ContactForm {
  phone: string;
}

export default function App() {
  const { control, handleSubmit } = useForm<ContactForm>({
    defaultValues: { phone: "" },
  });

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => alert(`Saved ${data.phone}`))}
      spacing={2}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormPhoneField
        control={control}
        defaultCountry="gb"
        helperText="Alerts are texted to this number"
        info="Include the area code."
        label="Phone"
        name="phone"
        rules={{
          required: "Enter a number",
          validate: (phone) => isValidPhone(phone) || "Enter a valid number",
        }}
        size="small"
      />
      <Button sx={{ alignSelf: "flex-end" }} type="submit" variant="contained">
        Save
      </Button>
    </Stack>
  );
}
