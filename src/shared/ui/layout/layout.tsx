import { FC, ReactNode, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { ToastProvider } from '../toast';

import styles from './layout.module.css';

type LayoutProps = {
  sidebar?: ReactNode;
};

export const Layout: FC<LayoutProps> = ({ sidebar }) => {
  return (
    <>
      <ToastProvider>
        <div className={styles.layout}>
          {sidebar && sidebar}

          <main className={styles.main}>
            {/* TODO: add loading component */}
            <Suspense fallback={<>Loading...</>}>
              <Outlet />
            </Suspense>
          </main>
        </div>
      </ToastProvider>
    </>
  );
};
