FROM node:lts-alpine

LABEL maintainer="lventekar@infinite.com"

COPY app.tgz .

RUN \
  tar zxf app.tgz --strip-components=1 && \
  rm -rf app.tgz

CMD ["npm", "run", "start"]
