import { AnimatePresence } from 'motion/react';
import { ProgressSpinner } from 'primereact/progressspinner';
import { FC, ReactNode, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { ToastProvider } from './toast';

type LayoutProps = { navigation?: ReactNode };

export const Layout: FC<LayoutProps> = ({ navigation }) => {
  return (
    <ToastProvider>
      <div className='w-screen h-screen flex flex-col'>
        <nav className='w-full h-16'>{navigation && navigation}</nav>
        <main className='w-full flex-1 overflow-y-auto p-8'>
          <Suspense
            fallback={
              <div className='flex justify-center items-center h-full'>
                <ProgressSpinner />
              </div>
            }
          >
            <AnimatePresence mode='wait'>
              <Outlet />
            </AnimatePresence>
          </Suspense>
        </main>
      </div>
    </ToastProvider>
  );
};
