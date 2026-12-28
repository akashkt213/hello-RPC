// Calls SayHello on the server as if it were a local function.
import * as grpc from "@grpc/grpc-js";
import { Greeter } from "./load";

// The client (or "stub") has the service's methods, but each one just sends a
// request to the server at this address.
const client = new Greeter("localhost:50051", grpc.credentials.createInsecure());
const deadline = Date.now() + 1000; // give up after 1 second

// Arguments: the HelloRequest, the call options, and a callback for the reply.
client.SayHello({ name: "Akash", age:26 }, { deadline }, (err, res) => {
  if (err) console.error(err.message); // server down, deadline passed, etc.
  else console.log(res?.message); // the decoded HelloResponse
  client.close(); // close the connection when done
});
