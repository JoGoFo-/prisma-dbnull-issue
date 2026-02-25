
import prisma from "@/lib/prisma";
import { Prisma as PrismaClient } from "./generated/prisma/client";
import { Prisma as PrismaBrowser } from "./generated/prisma/browser";
import { refresh } from "next/cache";
import ExampleTable from "./ExampleTable";




export default async function Home() {
  const data = await prisma.example.findMany();

  async function createClientExample() {
    "use server";
    await prisma.example.create({
      data: {
        name: `Client Example`,
        json: PrismaClient.DbNull,
      },
    });
    refresh();
  }

    async function createBrowserExample() {
      "use server";
      await prisma.example.create({
        data: {
          name: `Browser Example`,
          json: PrismaBrowser.DbNull,
        },
      });
      refresh();
    }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <ExampleTable data={data} onClientCreate={createClientExample} onBrowserCreate={createBrowserExample} />
    </div>
  );
}
