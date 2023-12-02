FROM 015137877991.dkr.ecr.us-east-1.amazonaws.com/nginx:alpine

RUN sed -i 's|http://localhost:8080|https://ghg-test.saic.com|g' .env

COPY build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
