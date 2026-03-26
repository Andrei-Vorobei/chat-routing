import React from 'react';
import { Link, NavLink } from 'react-router-dom';

import { Avatar } from '@components/avatar/avatar.jsx';
import { getTimeFromTimestamp } from '@services/utils.js';

import styles from './chats-list.module.css';

const getLastMessage = (messages) => {
  return [...messages].pop();
};

const normalizeData = (chats) => {
  return chats.map(({ recipientName, id, messages }) => {
    const lastMessage = getLastMessage(messages);
    return {
      recipientName,
      id,
      timestamp: lastMessage.timestamp,
      lastMessage: lastMessage,
    };
  });
};

export const ChatsList = ({ chats }) => {
  const normalizedData = React.useMemo(() => normalizeData(chats), [chats]);
  return (
    <ul>
      {normalizedData.map(({ id, recipientName, timestamp, lastMessage }, index) => (
        <li key={index}>
          <NavLink
            to={`/list/${id}`}
            className={({ isActive }) => (isActive ? styles.activeChat : styles.chat)}
          >
            <Avatar name={recipientName} />
            <div className={styles.chatContent}>
              <div className={styles.info}>
                <span>{recipientName}</span>
                <span>{getTimeFromTimestamp(timestamp)}</span>
              </div>
              <div className={styles.lastMessage}>
                <span>{lastMessage.text}</span>
              </div>
            </div>
          </NavLink>
        </li>
      ))}
    </ul>
  );
};
