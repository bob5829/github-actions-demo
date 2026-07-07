FROM node:24-alpine
WORKDIR /app
COPY src/ ./src/
EXPOSE 3000
USER node
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "src/index.js"]
