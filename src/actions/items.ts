"use server";

import { db } from "@/db";
import { lists, items, spins } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function createList(name: string) {
  const slug = slugify(name);
  const [list] = await db.insert(lists).values({ name, slug }).returning();
  revalidatePath("/");
  return list;
}

export async function getLists() {
  return db.select().from(lists).orderBy(lists.createdAt);
}

export async function getListWithItems(listId: string) {
  const [list] = await db.select().from(lists).where(eq(lists.id, listId));
  if (!list) return null;
  const listItems = await db
    .select()
    .from(items)
    .where(eq(items.listId, listId))
    .orderBy(items.createdAt);
  const history = await db
    .select()
    .from(spins)
    .where(eq(spins.listId, listId))
    .orderBy(desc(spins.spunAt))
    .limit(20);
  return { ...list, items: listItems, history };
}

export async function addItem(listId: string, name: string) {
  await db.insert(items).values({ listId, name });
  revalidatePath(`/list/${listId}`);
}

export async function toggleDone(itemId: string, done: boolean) {
  const [item] = await db
    .update(items)
    .set({ done })
    .where(eq(items.id, itemId))
    .returning();
  if (item) revalidatePath(`/list/${item.listId}`);
}

export async function removeItem(itemId: string) {
  const [item] = await db
    .delete(items)
    .where(eq(items.id, itemId))
    .returning();
  if (item) revalidatePath(`/list/${item.listId}`);
}

export async function logSpin(listId: string, itemName: string) {
  await db.insert(spins).values({ listId, itemName });
  revalidatePath(`/list/${listId}`);
}

export async function deleteList(listId: string) {
  await db.delete(lists).where(eq(lists.id, listId));
  revalidatePath("/");
}
