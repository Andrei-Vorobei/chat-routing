import clsx from 'clsx';

import styles from './button.module.css';

export const Button = ({ primary, secondary, ...props }) => {
  return (
    <button
      {...props}
      className={clsx(
        styles.button,
        primary && styles.primary,
        secondary && styles.secondary
      )}
    >
      {props.children}
    </button>
  );
};
