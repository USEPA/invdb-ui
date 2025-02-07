# FROM nginx:alpine
FROM nginx

#WORKDIR /usr/share/nginx/html

COPY dist /usr/share/nginx/html/invdb-ui
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]