import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import { OverridableComponent } from "@mui/material/OverridableComponent";
import Stack from "@mui/material/Stack";
import { useTheme } from "@mui/material/styles";
import { SvgIconTypeMap } from "@mui/material/SvgIcon";
import { Dispatch, SetStateAction } from "react";

import CodeBlock from "~/components/code/CodeBlock";

export interface SelectedIcon {
  icon: OverridableComponent<SvgIconTypeMap<object, "svg">> & {
    muiName: string;
  };
  name: string;
  title: string;
}

interface IconDialogProps {
  selectedIcon: SelectedIcon;
  setSelectedIcon: Dispatch<SetStateAction<SelectedIcon | null>>;
}

export default function IconDialog({
  setSelectedIcon,
  selectedIcon,
}: IconDialogProps) {
  const theme = useTheme();

  const palettes: {
    foreground: string | undefined;
    background: string | undefined;
  }[] = [
    {
      foreground: theme.vars?.palette.primary.main,
      background: theme.vars?.palette.primary.contrastText,
    },
    {
      foreground: theme.vars?.palette.text.primary,
      background: theme.vars?.palette.background.default,
    },
    {
      foreground: theme.vars?.palette.text.disabled,
      background: theme.vars?.palette.background.default,
    },
  ];

  return (
    <Dialog fullWidth onClose={() => setSelectedIcon(null)} open>
      <DialogTitle>{selectedIcon.title}</DialogTitle>
      <DialogContent>
        <Stack>
          <CodeBlock language="typescript">
            {`import ${selectedIcon.name}Icon from "@forest/ui/icons/${selectedIcon.name.replace("Icon", "")}";`}
          </CodeBlock>
          <Grid
            columns={5}
            container
            spacing={3}
            sx={{
              px: 4,
              py: 2,
              alignItems: "center",
            }}
          >
            <Grid
              container
              size={3}
              sx={{
                alignItems: "center",
                justifyContent: "center",
                borderRadius: (theme) => theme.shape.borderRadius,
                background: (theme) =>
                  `repeating-conic-gradient(rgba(${theme.vars?.palette.text.primaryChannel} / 0.3) 0 25%, rgba(${theme.vars?.palette.text.primaryChannel} / 0.1) 0 50%) 50% / 20px 20px`,
              }}
            >
              <selectedIcon.icon
                sx={{
                  fontSize: "unset",
                  width: "80%",
                  height: "unset",
                  aspectRatio: 1,
                }}
              />
            </Grid>
            <Grid columns={1} container size={2} sx={{ height: "80%" }}>
              <Grid size={1}>
                <Stack
                  direction="row"
                  spacing={3}
                  sx={{
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <selectedIcon.icon fontSize="small" />
                  <selectedIcon.icon fontSize="medium" />
                  <selectedIcon.icon fontSize="large" />
                </Stack>
              </Grid>
              {palettes.map(({ foreground, background }, index) => (
                <Grid columns={2} container key={index} size={1} spacing={0}>
                  <Grid container size={1} sx={{ justifyContent: "end" }}>
                    <Stack
                      sx={{
                        alignItems: "center",
                        justifyContent: "center",
                        py: 1,
                        px: 2,
                        borderRadius: (theme) => theme.shape.borderRadius,
                      }}
                    >
                      <selectedIcon.icon
                        sx={{
                          color: foreground,
                        }}
                      />
                    </Stack>
                  </Grid>
                  <Grid container size={1} sx={{ justifyContent: "start" }}>
                    <Stack
                      sx={{
                        alignItems: "center",
                        justifyContent: "center",
                        py: 1,
                        px: 2,
                        borderRadius: (theme) => theme.shape.borderRadius,
                        background: foreground,
                      }}
                    >
                      <selectedIcon.icon
                        sx={{
                          color: background,
                        }}
                      />
                    </Stack>
                  </Grid>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Stack>
      </DialogContent>
      <Divider />
      <DialogActions>
        <Button onClick={() => setSelectedIcon(null)}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}
