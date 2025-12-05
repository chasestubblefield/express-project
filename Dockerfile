FROM node:20-slim AS build
ENV PNPM_HOME=/pnpm
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

WORKDIR /app

RUN --mount=type=bind,src=package.json,dst=package.json \
    --mount=type=bind,src=pnpm-lock.yaml,dst=pnpm-lock.yaml \
    --mount=type=cache,id=pnpm,target=/pnpm/store \
    pnpm install --frozen-lockfile

COPY server.js .

CMD ["node", "server.js"]

EXPOSE 3000
