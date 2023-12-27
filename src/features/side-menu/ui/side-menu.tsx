import { MenuItem } from 'primereact/menuitem';
import { PanelMenu } from 'primereact/panelmenu';
import { FC } from 'react';
import { throughOptions } from '../lib';

import styles from './side-menu.module.css';

type SideMenuProps = {
  title?: string;
  model: MenuItem[];
};

export const SideMenu: FC<SideMenuProps> = ({ title, model }) => {
  return (
    <>
      <p className={styles.title}>{title && title}</p>
      <PanelMenu className={styles.menu} pt={throughOptions} model={model} />
    </>
  );
};
