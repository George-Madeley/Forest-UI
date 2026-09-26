"use client";
#!/bin/bash
cd "$(dirname $0)"
TS_PROTOC_OUT="app/gen/proto"

rm -rf ${TS_PROTOC_OUT}
mkdir -p ${TS_PROTOC_OUT}
protoc \
    --plugin=protoc-gen-ts_proto=${PWD}/node_modules/.bin/protoc-gen-ts_proto \
    --ts_proto_out=${TS_PROTOC_OUT} \
    --ts_proto_opt=enumsAsLiterals=true,unrecognizedEnum=false,useOptionals=messages,oneof=unions,outputServices=nice-grpc,outputServices=generic-definitions,outputIndex=true \
    -I ../proto\
    my/proto/v1/service.proto