# hello-grpc

A minimal gRPC hello world in TypeScript. The client sends a name and an age, and the server replies with a greeting.

Run all commands from this folder (`hello-grpc/`).

## Install

```bash
npm install
```

## Generate types

Run this after every change to `proto/hello.proto`:

```bash
npx proto-loader-gen-types --defaults --grpcLib=@grpc/grpc-js --outDir=src/generated proto/hello.proto
```

It prints nothing when it succeeds. Don't edit the files in `src/generated/` by hand, because they get overwritten.

## Run

Start the server and leave it running:

```bash
npx tsx src/server.ts
```

In a second terminal, run the client:

```bash
npx tsx src/client.ts
```

Expected output:

```
Hello, Akash, you are 26
```

Restart the server after changing `server.ts`, `load.ts` or `hello.proto`.

## Files

| File | Purpose |
|---|---|
| `proto/hello.proto` | The contract: the service and its messages |
| `src/load.ts` | Loads the contract for the client and server |
| `src/server.ts` | Implements `SayHello` on `localhost:50051` |
| `src/client.ts` | Calls `SayHello` and prints the reply |
| `src/generated/` | Generated TypeScript types |

## Troubleshooting

| Error | Fix |
|---|---|
| `ECONNREFUSED` | Start the server first |
| `EADDRINUSE` | The port is taken, probably by a server that's still running. Stop it with `Ctrl+C` |
| `ENOENT ... proto/hello.proto` | Run the command from `hello-grpc/` |
| `Not enough non-option arguments` | Add `proto/hello.proto` to the end of the generate command |
