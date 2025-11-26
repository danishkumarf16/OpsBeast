# Use Node 20 (minimum required for Vite)
FROM node:20.19-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev"]
