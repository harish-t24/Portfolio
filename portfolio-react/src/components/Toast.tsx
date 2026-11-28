import { useEffect, useState } from 'react';

export function Toast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setVisible(true);
    }, 1000);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 5000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div id="toast" className={visible ? 'show' : ''}>
      Welcome to My Portfolio 👋
    </div>
  );
}
