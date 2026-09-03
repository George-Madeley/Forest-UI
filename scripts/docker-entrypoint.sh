#!/bin/bash

# Wrap command in "sg" so that the build user runs as the docker group. This allows the building of docker images within a docker container
exec sg docker -c "$*"
