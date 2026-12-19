FROM node:20-alpine
WORKDIR /app
COPY . .
USER root
CMD ["node", "server.js"]
