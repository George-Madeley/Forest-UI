"use client";
import FormChipsField from "@forest/form/components/FormChipsField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { useForm } from "react-hook-form";

interface DeviceForm {
  tags: string[];
}

export default function App() {
  const { control, handleSubmit } = useForm<DeviceForm>({
    defaultValues: { tags: ["roof"] },
  });

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => alert(`Saved ${data.tags.join(", ")}`))}
      spacing={2}
      sx={{ width: "100%", maxWidth: 560 }}
    >
      <FormChipsField
        control={control}
        helperText="Press Enter after each tag"
        info="Group devices by tag on the map."
        label="Tags"
        name="tags"
        rules={{
          validate: (tags) => tags.length <= 5 || "Use five tags or fewer",
        }}
        size="small"
      />
      <Button sx={{ alignSelf: "flex-end" }} type="submit" variant="contained">
        Save
      </Button>
    </Stack>
  );
}
