import { Avatar } from '@components/avatar/avatar.jsx';
import { ChatsList } from '@components/chats-list/index.jsx';

import { chats } from '../../data/chats.js';
import logoutImage from '../../images/logout.svg';

import styles from './list.module.css';

export const ListPage = () => {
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
        {/* Здесь должен быть ваш код */}
      </div>
    </div>
  );
};
