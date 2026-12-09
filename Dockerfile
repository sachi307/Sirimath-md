FROM node:26-alpine
RUN apk add --no-cache \
    git \
    ffmpeg \
    libwebp-tools \
    python3 \
    make \
    g++
# the code in this folder is the bot (no download from another repository)
WORKDIR /rgnk
COPY package.json yarn.lock ./
RUN npm install -g --force yarn pm2 && yarn install
COPY . .
RUN mkdir -p temp
ENV TZ=Asia/Colombo
CMD ["npm", "start"]
