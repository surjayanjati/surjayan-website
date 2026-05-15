#!/usr/bin/env sh

set -eu

mkdir -p backend frontend

{
  printf 'PORT=%s\n' "${BACKEND_PORT:-5001}"
  printf 'CLIENT_URLS=%s\n' "${BACKEND_CLIENT_URLS:-http://localhost:3000}"
  printf 'NODE_ENV=%s\n' "${BACKEND_NODE_ENV:-production}"
  printf 'CONTACT_EMAIL=%s\n' "${CONTACT_EMAIL:-surjojati@gmail.com}"
  printf 'MONGODB_URI=%s\n' "${MONGODB_URI:-}"
  printf 'MONGODB_DB_NAME=%s\n' "${MONGODB_DB_NAME:-surjayan}"
  printf 'ADMIN_EMAIL=%s\n' "${ADMIN_EMAIL:-}"
  printf 'ADMIN_PASSWORD=%s\n' "${ADMIN_PASSWORD:-}"
  printf 'ADMIN_TOKEN_SECRET=%s\n' "${ADMIN_TOKEN_SECRET:-}"
  printf 'UPLOAD_MAX_FILE_SIZE_MB=%s\n' "${UPLOAD_MAX_FILE_SIZE_MB:-8}"
  printf 'CLOUDINARY_CLOUD_NAME=%s\n' "${CLOUDINARY_CLOUD_NAME:-}"
  printf 'CLOUDINARY_API_KEY=%s\n' "${CLOUDINARY_API_KEY:-}"
  printf 'CLOUDINARY_API_SECRET=%s\n' "${CLOUDINARY_API_SECRET:-}"
  printf 'CLOUDINARY_FOLDER=%s\n' "${CLOUDINARY_FOLDER:-surjayan/projects}"
} > backend/.env

{
  printf 'PORT=%s\n' "${BACKEND_PORT:-5001}"
  printf 'CLIENT_URLS=%s\n' "${BACKEND_CLIENT_URLS:-http://localhost:3000}"
  printf 'NODE_ENV=%s\n' "${BACKEND_NODE_ENV:-production}"
} > backend/.env.docker

{
  printf 'FrontendPort=%s\n' "${FRONTEND_PORT:-3000}"
  printf 'API_URL=%s\n' "${FRONTEND_API_URL:-http://backend:5001}"
  printf 'NODE_ENV=%s\n' "${FRONTEND_NODE_ENV:-production}"
} > frontend/.env.docker

{
  printf 'NEXT_PUBLIC_API_URL=%s\n' "${NEXT_PUBLIC_API_URL:-}"
  printf 'NODE_ENV=%s\n' "${FRONTEND_NODE_ENV:-production}"
} > frontend/.env.production
