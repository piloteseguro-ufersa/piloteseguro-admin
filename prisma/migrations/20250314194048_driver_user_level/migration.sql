-- CreateTable
CREATE TABLE "DriverUserLevel" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "points" INTEGER NOT NULL,

    CONSTRAINT "DriverUserLevel_pkey" PRIMARY KEY ("id")
);
