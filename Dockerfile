FROM 015137877991.dkr.ecr.us-east-1.amazonaws.com/nginx:alpine

#WORKDIR /usr/share/nginx/html

COPY dist /usr/share/nginx/html/invdb-ui
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
