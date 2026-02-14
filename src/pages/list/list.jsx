import { useEffect, useState } from 'react';

import { Avatar } from '@components/avatar/avatar.jsx';
import { ChatsList } from '@components/chats-list/index.jsx';

import logoutImage from '../../images/logout.svg';
import { getChats } from '../../services/api.js';

import styles from './list.module.css';

export const ListPage = () => {
  const [chats, setChats] = useState([]);

  useEffect(() => {
    getChats().then(setChats);
  }, []);

  const [searchValue, setSearchValue] = useState('');

  const onChange = (e) => {
    setSearchValue(e.target.value);
  };

  return (
    <div className={styles.container}>
      <div className={styles.list}>
        <div className={styles.searchbar}>
          <Avatar name={'A'} />
          <div className={styles.link}>
            <img alt="logout" src={logoutImage} />
          </div>
        </div>
        <ChatsList chats={chats} />
      </div>
      {/* Здесь должен быть ваш код */}
    </div>
  );
};
