export const getChats = () => import('../data/chats.json').then(({ chats }) => chats);

export async function chatLoader() {
  const chats = await getChats();
  return { chats };
}
