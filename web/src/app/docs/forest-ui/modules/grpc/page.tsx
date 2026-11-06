import Alert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import BulletListItem from "~/components/BulletListItem";
import Code from "~/components/code/Code";
import CodeBlock from "~/components/code/CodeBlock";
import SectionHeading from "~/components/layout/SectionHeading";
import Link from "~/components/NextLink";
import SeeMore from "~/components/SeeMore";
import { pageMetadata } from "~/utils/docsLibrary";
import getPageId from "~/utils/getPageId";

import createGrpcExample from "./_examples/grpc-createGrpc?raw";
import providerExample from "./_examples/grpc-provider?raw";
import tsProtoExample from "./_examples/grpc-tsProto.sh?raw";
import { grpcNavItem } from "./item";

export const metadata = pageMetadata(grpcNavItem);

export default async function Page() {
  const pageId = await getPageId(__filename);
  return (
    <Stack spacing={4}>
      <Stack spacing={2}>
        <Typography variant="subtitle1">
          gRPC is a modern open source high performance Remote Procedure Call
          (RPC) framework that can run in any environment. gRPC is commonly used
          throughout our apps and often paired with loading state,
          `useEffect`&apos;s and more to make responsive gRPC calls. This system
          provides a type-safe, responsive, easy way to make quick gRPC calls
          from within your components.
        </Typography>
      </Stack>
      <Divider />
      <Stack spacing={2}>
        <SectionHeading id={`${pageId}-api`}>API</SectionHeading>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-usage`} level={1}>
            Usage
          </SectionHeading>
          <Typography>
            The system works by creating a context-provider-hook system. A
            provider component is created storing your client stub (no more
            creating a client stub for every request!), and a series of hooks
            that either give you access to the client stub or allow you to make
            quick gRPC calls.
          </Typography>
          <Stack spacing={2}>
            <SectionHeading id={`${pageId}-compiling`} level={2}>
              Compiling
            </SectionHeading>
            <Typography>
              To begin, you must first compile your protobuf files into
              TypeScript using `ts-proto` and `nice-grpc`. I recommend using the
              following command and arguments:
            </Typography>
            <Box sx={{ overflowX: "scroll", width: "100%" }}>
              <CodeBlock language="bash">{tsProtoExample}</CodeBlock>
            </Box>
            <Alert severity="info">
              <AlertTitle>
                <Code>ts-proto</Code> API
              </AlertTitle>
              To learn more about <Code>ts-proto</Code> and the different
              compiling options it provides, please use the following resource:{" "}
              <Link
                href="https://github.com/stephenh/ts-proto"
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                github.com/stephenh/ts-proto
              </Link>
            </Alert>
            <Typography>
              We use <Code>nice-grpc</Code> under-the-hood instead of{" "}
              <Code>improbable-eng/grpc-web</Code> as <Code>nice-grpc</Code> can
              build for both server- and client- applications whilst keeping all
              of the types and platform independent logic separate. Therefore,
              if you want to use SSR framework such as NextJs, React Router, or
              Electron, this is the go to library.
            </Typography>
            <Typography>
              In addition, <Code>nice-grpc</Code> provides the ability to abort
              calls via the <Code>AbortSignal</Code> API. Allowing your users to
              cancel gRPC calls that take to long to compute (i.e., fle
              download).
            </Typography>
            <Alert severity="info">
              <AlertTitle>
                <Code>nice-grpc</Code> API
              </AlertTitle>
              To learn more about <Code>nice-grpc</Code> API, please use the
              following resource:{" "}
              <Link
                href="https://github.com/deeplay-io/nice-grpc"
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                github.com/deeplay-io/nice-grpc
              </Link>
            </Alert>
            <Typography>
              This will now have created your TypeScript representation of your
              proto files. In these files, there will be a RPC Service
              definition that will be used by this system to create your type
              sage gRPC system.
            </Typography>
          </Stack>
          <Stack spacing={2}>
            <SectionHeading id={`${pageId}-integration`} level={2}>
              Integration
            </SectionHeading>
            <Typography>
              To get access to these providers and hooks, you must first create
              them by running the `createGrpc` method and pass in your RPC
              service definition. In the example code below, we pass in
              `WebRpcDefinition`. Your&apos;s will be named
              `&lt;MyServiceName&gt;Definition` where `&lt;MyServiceName&gt;` is
              the name of the RPC service in your proto files.
            </Typography>
            <Box sx={{ overflowX: "auto", width: "100%" }}>
              <CodeBlock language="tsx">{createGrpcExample}</CodeBlock>
            </Box>
            <Typography>
              Now, you need to <i>provide</i> your <Code>GrpcProvider</Code> to
              your whole app. You will need to provide a <Code>proxyUrl</Code>{" "}
              to the provider which is the URL of your gRPC Web Proxy.
            </Typography>
            <Box sx={{ overflowX: "auto", width: "100%" }}>
              <CodeBlock language="tsx">{providerExample}</CodeBlock>
            </Box>
            <Typography>
              Now you can use the returned hooks throughout your app in child
              components of the <Code>GrpcProvider</Code>.
            </Typography>
          </Stack>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-provider`} level={1}>
            Provider
          </SectionHeading>
          <Typography>
            The <Code>GrpcProvider</Code> stores the gRPC client stub and
            providers and allows the developer to specify the endpoint. However,
            the provider offers additional props to modify how the data is
            transmitted. The client is only recreated when <Code>url</Code>,{" "}
            <Code>transport</Code> or <Code>defaultCallOptions</Code> change, so
            keep object props such as <Code>transport</Code>,{" "}
            <Code>defaultCallOptions</Code> and <Code>metadata</Code>{" "}
            referentially stable (for example with <Code>useMemo</Code>).
          </Typography>
          <List dense>
            <BulletListItem>
              <Typography>
                <Code>useRest</Code> If set to true, the protobuf messages are
                serialized and sent to your URL via REST. This is useful if you
                want to use Protobuf with a RESTful backend instead of using
                gRPC.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>metadata</Code> This is the default metadata to attach to
                your gRPC/REST request. The <Code>useGrpc</Code> and{" "}
                <Code>useGrpcQuery</Code> hooks provide the ability to overwrite
                the provided default metadata. The <Code>createGrpc</Code>{" "}
                method accepts a generic type for the metadata. This ensures
                that you can specify the metadata type/interface and wherever
                you use it, it will be type-safe; any metadata misspellings will
                be caught by the compiler.
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>transport</Code> The transport to use for the channel. If
                not specified, the default transport based on fetch will be
                used. Other supported transports include WebsocketTransport
                (works only with grpcwebproxy) and NodeHttpTransport (works only
                in NodeJS).
              </Typography>
            </BulletListItem>
            <BulletListItem>
              <Typography>
                <Code>defaultCallOptions</Code> Default call options per method,
                or <Code>&apos;*&apos;</Code> for all methods.
              </Typography>
            </BulletListItem>
          </List>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-hooks`} level={1}>
            Hooks
          </SectionHeading>
          <Typography>
            <Code>createGrpc</Code> returns multiple hooks to allow you to make
            quick and responsive gRPC calls.
          </Typography>
          <Stack spacing={2}>
            <SectionHeading id={`${pageId}-use-grpc`} level={2}>
              <Code>useGrpc</Code>
            </SectionHeading>
            <Typography>
              <Code>useGrpc</Code> is the most usage hook you can use to make
              gRPC calls. All you need to do is pass in a string of the name of
              the RPC method you want to call. You will immediately notice that
              the string is type-safe meaning that if you miss-spell your RPC
              method name, the compiler will throw an error. The hook will now
              return an instance of <Code>UseMutationResult</Code> from the
              TanStack Query library. This is an object that contains a range of
              fetch request state (i.e., <Code>isLoading</Code>,{" "}
              <Code>isFetching</Code>, <Code>isError</Code> and more) along with
              synchronous and asynchronous methods to make your RPC call.{" "}
            </Typography>
            <Alert severity="info">
              <AlertTitle>
                <Code>useMutation</Code> API
              </AlertTitle>
              To learn more about the <Code>useMutation</Code> API from TanStack
              Query, please use the following resource:{" "}
              <Link
                href="https://tanstack.com/query/latest/docs/framework/react/reference/useMutation"
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                tanstack.com/useMutation
              </Link>
            </Alert>
            <Typography>
              You can now uses these methods to make your gRPC calls and then
              use the attributes to creating responsive components such as
              loading spinners or error alerts.
            </Typography>
            <Typography>
              The <Code>useGrpc</Code> takes in a second optional options
              object. This extends the <Code>useMutation</Code> argument and the{" "}
              <Code>GrpcProvider</Code> props allowing you to overwrite the
              default values provided and fully use the <Code>useMutation</Code>{" "}
              API.
            </Typography>
            <Alert severity="warning">
              <AlertTitle>Omitted Options</AlertTitle>
              Not all of the attributes and props from the{" "}
              <Code>useMutation</Code> argument and <Code>GrpcProvider</Code>{" "}
              props are provided. One should note that you cannot set the{" "}
              <Code>MutationFn</Code> from <Code>useMutation</Code> nor can you
              overwrite the <Code>transport</Code> or{" "}
              <Code>defaultCallOptions</Code> from the <Code>GrpcProvider</Code>
              .
            </Alert>
          </Stack>
          <Stack spacing={2}>
            <SectionHeading id={`${pageId}-use-grpc-query`} level={2}>
              <Code>useGrpcQuery</Code>
            </SectionHeading>
            <Typography>
              <Code>useGrpcQuery</Code> is very similar to the{" "}
              <Code>useGrpc</Code> hook but instead of he request eing wrapped
              around TanStack Queries <Code>useMutation</Code> hook, it is
              instead wrapped around TanStack Queries <Code>useQuery</Code>{" "}
              hook. This means that you can call your specified gRPC method when
              the component mounts. However, the <Code>useQuery</Code> does not
              allow you to pass in request arguments, therefore,{" "}
              <Code>useGrpcQuery</Code> limits what RPC methods you can call.{" "}
              <b>
                You may only call RPC methods that use <Code>Empty</Code> as
                their request message type.
              </b>
            </Typography>
            <Typography>
              Just like with <Code>useGrpc</Code>, <Code>useGrpcQuery</Code>{" "}
              provides a second optional options object that extends the{" "}
              <Code>useQuery</Code> args and the <Code>GrpcProvider</Code>{" "}
              props.
            </Typography>
            <Alert severity="info">
              <AlertTitle>
                <Code>useQuery</Code> API
              </AlertTitle>
              To learn more about the <Code>useQuery</Code> API from TanStack
              Query, please use the following resource:{" "}
              <Link
                href="https://tanstack.com/query/latest/docs/framework/react/reference/useQuery"
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                tanstack.com/useQuery
              </Link>
            </Alert>
            <Typography>
              The <Code>useGrpcQuery</Code> also provides two additional props
              unique to this hook; <Code>onSuccess</Code> and{" "}
              <Code>onError</Code>. These are called automatically on either a
              successful or failed gRPC/REST fetch request, respectively.{" "}
              <Code>onSuccess</Code> receives the retrieved response message as
              an argument whilst <Code>onError</Code> receives the caught error.
              It should be noted that neither callbacks interfere with the
              pre-existing process. The hook still uses the response message as
              its data state and the caught error is re-thrown once the{" "}
              <Code>onError</Code> callback has run.
            </Typography>
          </Stack>
          <Stack spacing={2}>
            <SectionHeading id={`${pageId}-use-grpc-method`} level={2}>
              <Code>useGrpcMethod</Code>
            </SectionHeading>
            <Typography>
              If you do not like all of the shenanigans of{" "}
              <Code>@tanstack/query</Code> that the previous hooks/methods come
              with, <Code>useGrpcMethod</Code> is what you want.{" "}
              <Code>useGrpcMethod</Code> returns a function to call the
              specified method (unary or streaming) without the tanstack query
              wrappers. Simply specify the method you wish to call, then pass in
              the request argument and metadata to the returned function to make
              the gRPC call.
            </Typography>
            <Alert severity="warning">
              <AlertTitle>
                <Code>@tanstack/query</Code> API still required
              </AlertTitle>
              Despite <Code>useGrpcMethod</Code> not wrapping its returned
              function in either a <Code>useMutation</Code> or{" "}
              <Code>useQuery</Code>, using this gRPC module still requires you
              to install <Code>@tanstack/query</Code>.
              <Link
                href="https://tanstack.com/query/latest/docs/framework/react/reference/useMutation"
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  fontWeight: 700,
                }}
              >
                tanstack.com
              </Link>
            </Alert>
            <Typography>
              Because <Code>useGrpcMethod</Code> does not use{" "}
              <Code>@tanstack/query</Code>, you do not get any inbuilt loading
              or error state. In addition, if you are using the{" "}
              <Code>queryClient</Code> to manage your mutation s and queries,
              using <Code>useGrpcMethod</Code> will mitigate that management.
              i.e., if your <Code>queryClient</Code> to intercept all
              query/mutation errors, the errors from <Code>useGrpcMethod</Code>{" "}
              would <i>not</i> be intercepted.
            </Typography>
          </Stack>
          <Stack spacing={2}>
            <SectionHeading id={`${pageId}-use-grpc-client`} level={2}>
              <Code>useGrpcClient</Code>
            </SectionHeading>
            <Typography>
              This hook just simply gives you direct access to the gRPC client
              created by the provider. Great if you want more direct control
              over the client instance.
            </Typography>
          </Stack>
        </Stack>
        <Stack spacing={2}>
          <SectionHeading id={`${pageId}-multiple-services`} level={1}>
            Multiple RPC Services
          </SectionHeading>
          <Typography>
            Because each call to <Code>createGrpc</Code> creates its own
            context, provider, and hooks, you can therefore use this system to
            create multiple interfaces with other gRPC services with no
            crossover. Though, it is wise to rename the returned hooks and
            provides so a developer will not get confused over which
            provider/hook is connected to what gRPC service.
          </Typography>
        </Stack>
      </Stack>
      <SeeMore href="/docs/forest-ui/modules/grpc" />
    </Stack>
  );
}
