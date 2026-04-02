-- CreateTable
CREATE TABLE "account" (
    "id" SERIAL NOT NULL,
    "userName" TEXT NOT NULL,
    "passWord" TEXT NOT NULL,

    CONSTRAINT "account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cloud" (
    "id" SERIAL NOT NULL,
    "cloud_name" TEXT NOT NULL,
    "api_key" TEXT NOT NULL,
    "api_secret" TEXT NOT NULL,
    "folder" TEXT NOT NULL,

    CONSTRAINT "cloud_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "drive" (
    "id" SERIAL NOT NULL,
    "folder" TEXT NOT NULL,
    "client_email" TEXT NOT NULL,
    "private_key" TEXT NOT NULL,

    CONSTRAINT "drive_pkey" PRIMARY KEY ("id")
);
