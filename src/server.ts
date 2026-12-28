// Runs the real SayHello function and waits for clients to call it.
import * as grpc from "@grpc/grpc-js";
import type { GreeterHandlers } from "./generated/hello/Greeter";
import { Greeter } from "./load";

// The implementation of each rpc in the Greeter service.
const handlers: GreeterHandlers = {
  // call.request is the decoded HelloRequest sent by the client.
  SayHello(call, callback) {
    console.log("received:", call.request.name, call.request.age);
    // callback(error, response) sends the reply; null means no error.
    callback(null, { message: `Hello, ${call.request.name}, you are ${call.request.age}` });
  },
};

const server = new grpc.Server();
// Connect the contract (Greeter.service) to our implementation (handlers).
server.addService(Greeter.service, handlers);
// Open the port and start listening. createInsecure() means no encryption,
// which is fine for local learning but not for production.
server.bindAsync("localhost:50051", grpc.ServerCredentials.createInsecure(), (err, port) => {
  if (err) throw err; // for example, the port is already in use
  console.log(`listening on port ${port}`);
});
