import { MenuItem } from 'primereact/menuitem';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo } from '@/features/logo';
import { SideMenu } from '@/features/side-menu';
import { getOptionsModel, options } from '../lib';

import styles from './side-bar.module.css';

type SideBarProps = { props?: MenuItem[] };

export const SideBar: FC<SideBarProps> = () => {
  const navigate = useNavigate();
  const model = getOptionsModel({ options, navigate });

  return (
    <aside className={styles.aside}>
      <Logo />
      <SideMenu model={model} />
      <SideMenu model={model} title='Options' />
    </aside>
  );
};
