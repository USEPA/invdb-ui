FROM 015137877991.dkr.ecr.us-east-1.amazonaws.com/node:19-alpine as builder

WORKDIR /usr/src/app

ENV PATH /usr/src/node_modules/.bin:$PATH

# inject all environment vars we'll need
ARG VITE_INVDB_MS_API_URL
# expose the variable to the finished cotainer
ENV VITE_INVDB_MS_API_URL=$VITE_INVDB_MS_API_URL

#RUN --mount=type=bind,source=package.json,target=package.json \
#    --mount=type=bind,source=package-lock.json,target=package-lock.json \
#    --mount=type=cache,target=/root/.npm \
#    npm clean-install --omit=dev

RUN rm -Rf dist node_modules

COPY . ./

RUN npm clean-install --omit=dev
RUN npm run build

FROM 015137877991.dkr.ecr.us-east-1.amazonaws.com/nginx:alpine as prod

COPY --from=builder /usr/src/app/dist /usr/share/nginx/html/invdb-ui
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
