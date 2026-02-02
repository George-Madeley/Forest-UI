import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Route } from "next";
import NextLink from "next/link";

import Error404 from "~/components/images/Error404";

export default function NotFound() {
  return (
    <Container>
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          width: 1,
          height: "100vh",
          minHeight: { xs: 450, sm: 600, md: 800 },
        }}
      >
        <Stack
          gap={{ xs: 4, sm: 1 }}
          justifyContent="center"
          sx={{ height: 1, width: "100%" }}
        >
          <Error404 />
          <Stack
            alignItems="center"
            gap={2.25}
            sx={{ mt: { sm: -5, lg: -6.25 } }}
          >
            <Typography sx={{ width: { xs: 210, sm: 300 } }} textAlign="center">
              Looks like you&apos;ve taken a wrong turn. Lets get you back on
              track!
            </Typography>
            <Button
              component={NextLink}
              href={"/" satisfies Route}
              size="medium"
              variant="contained"
            >
              Back to Home Page
            </Button>
          </Stack>
        </Stack>
      </Stack>
    </Container>
  );
}
