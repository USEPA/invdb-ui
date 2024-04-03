FROM 015137877991.dkr.ecr.us-east-1.amazonaws.com/nginx:alpine

#WORKDIR /usr/share/nginx/html

COPY dist /usr/share/nginx/html/invdb-ui
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

RUN apk add --no-cache msttcorefonts-installer fontconfig
RUN update-ms-fonts

CMD ["nginx", "-g", "daemon off;"]
