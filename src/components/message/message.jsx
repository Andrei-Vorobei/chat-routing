import { getTimeFromTimestamp } from '@services/utils.js';

import statusImage from '../../images/status.svg';

import styles from './message.module.css';

export const Message = ({ id, message }) => {
  const isOwnMessage = id.toString() === message.senderId.toString();
  const messageClassname = isOwnMessage ? styles.ownMessage : styles.message;
  const containerClassname = isOwnMessage
    ? styles.ownMessageContainer
    : styles.messageContainer;
  const status = isOwnMessage ? <img src={statusImage} alt="status" /> : null;

  return (
    <div className={containerClassname}>
      <div className={messageClassname}>
        {message.text}
        <div className={styles.messageInfo}>
          <p>{getTimeFromTimestamp(message.timestamp)}</p>
          {status}
        </div>
      </div>
    </div>
  );
};
