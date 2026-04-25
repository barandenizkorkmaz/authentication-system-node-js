FROM node:22-alpine

WORKDIR /usr/src/app

RUN apk add --no-cache git

COPY package*.json ./
COPY yarn* ./

RUN yarn

COPY . .

# RUN yarn build
CMD ["yarn", "start"]