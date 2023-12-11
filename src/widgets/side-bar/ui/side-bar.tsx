import { MenuItem } from 'primereact/menuitem';
import { PanelMenu } from 'primereact/panelmenu';
import { useState, FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo } from '@/features/logo';
import { getOptionsModel, options, throughOptions } from '../lib';

import styles from './side-bar.module.css';

type SideBarProps = { props?: MenuItem[] };

export const SideBar: FC<SideBarProps> = ({ props }) => {
  const [lock, setLock] = useState(false);
  const navigate = useNavigate();
  const model = getOptionsModel({ options, navigate });

  return (
    <aside className={styles.aside}>
      <Logo />
      <PanelMenu className={styles.menu} pt={throughOptions} model={model} />
    </aside>
  );
};
