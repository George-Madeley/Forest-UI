"use client";
import { createSelectorContext } from "@forest/ui/contexts/createSelectorContext";
import useSelectorContext from "@forest/ui/hooks/useSelectorContext";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { memo, Profiler, PropsWithChildren, useRef, useState } from "react";

interface Status {
  battery: number;
  signal: number;
}

const statusContext = createSelectorContext<Status>();

function RenderCount({ children }: PropsWithChildren) {
  const count = useRef(0);
  const text = useRef<HTMLSpanElement>(null);
  return (
    <Profiler
      id="card"
      onRender={() => {
        count.current += 1;
        if (text.current) text.current.textContent = `${count.current}`;
      }}
    >
      {children}
      <Typography color="text.secondary" variant="body2">
        Renders: <span ref={text} />
      </Typography>
    </Profiler>
  );
}

const Battery = memo(function Battery() {
  const battery = useSelectorContext(statusContext, (status) => status.battery);
  return (
    <Card variant="outlined">
      <CardContent>
        <RenderCount>
          <Typography variant="h6">Battery {battery}%</Typography>
        </RenderCount>
      </CardContent>
    </Card>
  );
});

const Signal = memo(function Signal() {
  const signal = useSelectorContext(statusContext, (status) => status.signal);
  return (
    <Card variant="outlined">
      <CardContent>
        <RenderCount>
          <Typography variant="h6">Signal {signal} dBm</Typography>
        </RenderCount>
      </CardContent>
    </Card>
  );
});

export default function App() {
  const [status, setStatus] = useState<Status>({ battery: 80, signal: -60 });

  return (
    <statusContext.Provider value={status}>
      <Stack spacing={2}>
        <Stack direction="row" spacing={1}>
          <Button
            onClick={() =>
              setStatus((last) => ({ ...last, battery: last.battery - 1 }))
            }
            variant="outlined"
          >
            Drain battery
          </Button>
          <Button
            onClick={() =>
              setStatus((last) => ({ ...last, signal: last.signal + 1 }))
            }
            variant="outlined"
          >
            Boost signal
          </Button>
        </Stack>
        <Stack direction="row" spacing={2}>
          <Battery />
          <Signal />
        </Stack>
      </Stack>
    </statusContext.Provider>
  );
}
