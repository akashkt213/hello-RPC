import type * as grpc from '@grpc/grpc-js';
import type { MessageTypeDefinition } from '@grpc/proto-loader';

import type { GreeterClient as _hello_GreeterClient, GreeterDefinition as _hello_GreeterDefinition } from './hello/Greeter';
import type { HelloRequest as _hello_HelloRequest, HelloRequest__Output as _hello_HelloRequest__Output } from './hello/HelloRequest';
import type { HelloResponse as _hello_HelloResponse, HelloResponse__Output as _hello_HelloResponse__Output } from './hello/HelloResponse';

type SubtypeConstructor<Constructor extends new (...args: any) => any, Subtype> = {
  new(...args: ConstructorParameters<Constructor>): Subtype;
};

export interface ProtoGrpcType {
  hello: {
    Greeter: SubtypeConstructor<typeof grpc.Client, _hello_GreeterClient> & { service: _hello_GreeterDefinition }
    HelloRequest: MessageTypeDefinition<_hello_HelloRequest, _hello_HelloRequest__Output>
    HelloResponse: MessageTypeDefinition<_hello_HelloResponse, _hello_HelloResponse__Output>
  }
}

