FROM 015137877991.dkr.ecr.us-east-1.amazonaws.com/nginx:alpine

USER root
RUN apk add --no-cache nodejs npm
RUN npm --version

USER nginx
ARG env_mode=test
# Set the environment variable based on the ARG
ENV env_mode ${env_mode}

WORKDIR /user/src/app

# Copy package.json and package-lock.json (if available) into the container
COPY package*.json ./

# Install any dependencies
RUN npm install

COPY . .
RUN rm -rf dist
RUN npm run build

COPY /user/src/app/dist /usr/share/nginx/html/invdb-ui
COPY /user/src/app/dist/assets /usr/share/nginx/html/invdb-ui/assets 

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
