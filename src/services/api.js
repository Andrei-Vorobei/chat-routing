export const getChats = () => import('../data/chats.json').then(({ chats }) => chats);
