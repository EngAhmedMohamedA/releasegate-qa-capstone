FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN apt-get update && apt-get install -y --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/* \
    && npm ci
COPY . .
ENV PORT=4317 HOST=0.0.0.0 DB_PATH=/tmp/releasegate.sqlite
EXPOSE 4317
CMD ["npm", "start"]
