import { useState } from 'react';

import { Button } from '@components/button/button.jsx';
import { Input } from '@components/input/input.jsx';
import { PasswordInput } from '@components/password-input/password-input.jsx';

import styles from './login.module.css';

export function LoginPage() {
  const [form, setValue] = useState({ email: '', password: '' });

  const onChange = (e) => {
    setValue({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className={styles.wrapper}>
      <form className={styles.form}>
        <h1 className={styles.heading}>Вход</h1>
        <Input placeholder="Email" value={form.email} name="Логин" onChange={onChange} />
        <PasswordInput
          placeholder="Пароль"
          value={form.password}
          name="password"
          onChange={onChange}
        />
        <Button primary={true} onClick={() => {}}>
          Войти
        </Button>
      </form>
    </div>
  );
}
