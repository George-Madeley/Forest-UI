"use client"; // Error boundaries must be Client Components

import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useEffect } from "react";

import Error500 from "~/components/images/Error500";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <Container>
      <Stack
        sx={{
          alignItems: "center",
          justifyContent: "center",
          width: 1,
          height: "100vh",
          minHeight: { xs: 450, sm: 600, md: 800 },
        }}
      >
        <Stack
          spacing={{ xs: 4, sm: 1 }}
          sx={{ height: 1, width: "100%", justifyContent: "center" }}
        >
          <Error500 />
          <Stack
            spacing={2.25}
            sx={{
              mt: { sm: -5, lg: -6.25 },
              alignItems: "center",
            }}
          >
            <Typography
              sx={{ width: { xs: 210, sm: 300 }, textAlign: "center" }}
            >
              Please try again later or feel free to contact us if the problem
              persists.
            </Typography>
            <Button onClick={() => reset()} size="medium" variant="contained">
              Try again
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </Container>
  );
}
