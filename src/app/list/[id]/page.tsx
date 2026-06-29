import { notFound } from "next/navigation";
import { getListWithItems } from "@/actions/items";
import ListDetailClient from "./ListDetailClient";

export default async function ListPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const list = await getListWithItems(id);
  if (!list) notFound();

  return <ListDetailClient list={list} />;
}
