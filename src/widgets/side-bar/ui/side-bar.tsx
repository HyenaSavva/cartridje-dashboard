import { MenuItem } from 'primereact/menuitem';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo } from '@/features/logo';
import { SideMenu } from '@/features/side-menu';
import { getOptionsModel, firstOptions, secondOptions } from '../lib';

import styles from './side-bar.module.css';

type SideBarProps = { props?: MenuItem[] };

export const SideBar: FC<SideBarProps> = () => {
  const navigate = useNavigate();
  const firstModel = getOptionsModel({ options: firstOptions, navigate });
  const secondModel = getOptionsModel({ options: secondOptions, navigate });

  return (
    <aside className={styles.aside}>
      <Logo />
      <SideMenu model={firstModel} />
      <SideMenu model={secondModel} title='Options' />
    </aside>
  );
};
