import { RouterProvider, createBrowserRouter } from 'react-router-dom';

import { LoginPage, ListPage, NotFoundPage, ChatPage } from '@pages/';
import { chatLoader } from '@services/api';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/list',
    element: <ListPage />,
    children: [
      {
        path: ':chatId',
        element: <ChatPage />,
      },
    ],
    loader: chatLoader,
    HydrateFallback: () => null,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
