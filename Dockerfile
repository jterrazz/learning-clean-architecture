FROM node:24-bookworm

WORKDIR /home

# Step 1: Install Dependencies
COPY ./package.json .
COPY ./yarn.lock .
RUN yarn install --frozen-lockfile

# Step 2: Copy Api Files
COPY . .

# Step 3: Generate Prisma Client
RUN npx prisma generate
