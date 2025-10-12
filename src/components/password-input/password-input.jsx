import { useState } from 'react';

import { Input } from '@components/input/input.jsx';

import eyeOff from '../../images/eye-off.svg';
import eye from '../../images/eye.svg';

const EyeOff = (props) => <img src={eyeOff} alt="eye-off" onClick={props.onClick} />;
const Eye = (props) => <img src={eye} alt="eye-off" onClick={props.onClick} />;

export const PasswordInput = ({ ...props }) => {
  const [isVisible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      type={isVisible ? 'text' : 'password'}
      icon={isVisible ? EyeOff : Eye}
      onIconClick={() => setVisible(!isVisible)}
    />
  );
};
