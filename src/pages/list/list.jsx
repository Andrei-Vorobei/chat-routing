import { useMemo } from 'react';
import { Outlet, useLoaderData, useSearchParams } from 'react-router-dom';

import { Avatar } from '@components/avatar/avatar.jsx';
import { ChatsList } from '@components/chats-list/index.jsx';
import { Input } from '@components/input/input.jsx';

import logoutImage from '../../images/logout.svg';

import styles from './list.module.css';

export const ListPage = () => {
  const { chats } = useLoaderData();
  // const [searchValue, setSearchValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  const onChange = (e) => {
    let filter = e.target.value;
    if (filter) {
      setSearchParams({ filter });
    } else {
      setSearchParams({});
    }
  };

  const preparedData = useMemo(() => {
    const filter = searchParams.get('filter');
    if (!filter) {
      return chats;
    }

    return chats.filter(
      (chat) =>
        chat.recipientName
          .toLocaleLowerCase()
          .indexOf(searchParams.get('filter').toLocaleLowerCase()) > -1
    );
  }, [searchParams]);

  return (
    <div className={styles.container}>
      <div className={styles.list}>
        <div className={styles.searchbar}>
          <Avatar name={'A'} />
          <Input
            placeholder="Поиск"
            onChange={onChange}
            value={searchParams.get('filter') ?? ''}
          />
          <div className={styles.link}>
            <img alt="logout" src={logoutImage} />
          </div>
        </div>
        <ChatsList chats={preparedData} />
      </div>
      <Outlet />
    </div>
  );
};
