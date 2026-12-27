FROM node:26.15-alpine AS node

ENV NODE_ENV=prod

COPY . /blog
RUN cd /blog && \
    npm ci && \
    npm run build

FROM nginx:1.31.11-alpine
LABEL maintainer="Alejandro Celaya <alejandro@alejandrocelaya.com>"
RUN rm -r /usr/share/nginx/html && rm /etc/nginx/conf.d/default.conf
COPY --from=node /blog/build /usr/share/nginx/html
COPY config/nginx.conf /etc/nginx/conf.d/default.conf
