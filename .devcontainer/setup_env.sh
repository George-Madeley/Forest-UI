#!/bin/bash
echo "USER_ID=$(id -u)" > .devcontainer/.env
echo "GROUP_ID=$(id -g)" >> .devcontainer/.env
echo "DOCKER_GROUP_ID=$(getent group docker | cut -d: -f3)" >> .devcontainer/.env
echo "CLAUDE_CACHE_BUST=$(date +%s)" >> .devcontainer/.env
