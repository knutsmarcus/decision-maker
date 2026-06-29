import { getLists } from "@/actions/items";
import HomeClient from "./HomeClient";

export default async function Home() {
  const allLists = await getLists();
  return <HomeClient lists={allLists} />;
}
