#Use official Node.js runtime
FROM node:22-alpine

#Set the working directory inside the container
WORKDIR /app

#Copy package files first
COPY package*.json ./

#Install production dependencies
RUN npm install --omit=dev

#Copy application source code
COPY src/ ./src/

#Expose application application port
EXPOSE 3000

#Start the application
CMD ["node","src/server.js"]
