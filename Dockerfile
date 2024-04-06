FROM 015137877991.dkr.ecr.us-east-1.amazonaws.com/node:18-alpine as build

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

FROM 015137877991.dkr.ecr.us-east-1.amazonaws.com/nginx:alpine

COPY --from=build /user/src/app/dist /usr/share/nginx/html/invdb-ui
COPY --from=build /user/src/app/dist/assets /usr/share/nginx/html/invdb-ui/assets 
COPY --from=build /user/src/app/dist/imgs /usr/share/nginx/html/invdb-ui/imgs

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
