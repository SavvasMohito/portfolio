#######################################
# Build stage
#######################################
FROM node:18-bullseye as builder

WORKDIR /app

COPY . .

RUN npm install
RUN npm run build
RUN npx --yes playwright install
RUN npx --yes playwright install-deps 

#######################################
# Serve stage
#######################################
FROM node:18.14-slim

WORKDIR /app

COPY --from=builder /app/package.json .
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/build ./build

EXPOSE 3000

CMD ["node", "build/index.js"]