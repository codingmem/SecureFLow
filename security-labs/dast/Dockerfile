FROM node:22-alpine

WORKDIR /app
#Copy exsiting production dependencies
COPY node_modules/ ./node_modules/

#Copy vulnerable lab application
COPY security-labs/dast/vulnerable-app.js ./vulnerable-app.js

#Select the DAST application version
ARG APP_FILE=vulnerable-app.js
COPY security-labs/dast/${APP_FILE} ./app.js


EXPOSE 3001

CMD ["node", "app.js"]
