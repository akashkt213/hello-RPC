// Turns hello.proto into objects that both the client and server use.
import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import type { ProtoGrpcType } from "./generated/hello";

// Read and parse the contract at runtime. The path is relative to the folder
// you run from, so run commands inside hello-grpc/.
// defaults: true fills in missing fields ("" for strings, 0 for numbers).
const definition = protoLoader.loadSync("proto/hello.proto", { defaults: true });

// Build the gRPC objects. TypeScript can't see inside a file loaded at runtime,
// so the cast tells it to use our generated types.
const proto = grpc.loadPackageDefinition(definition) as unknown as ProtoGrpcType;

// "hello" is the package name and "Greeter" is the service in the .proto file.
export const Greeter = proto.hello.Greeter;
