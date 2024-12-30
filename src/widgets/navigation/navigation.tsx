import { Avatar } from 'primereact/avatar';
import { Button } from 'primereact/button';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { InputSwitch } from 'primereact/inputswitch';
import { Menu } from 'primereact/menu';
import { Menubar } from 'primereact/menubar';
import { OverlayPanel } from 'primereact/overlaypanel';
import { FC, ReactNode, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { selectUserData, useTheme } from '@/entities/user';
import { useAppSelector } from '@/shared/model';

export const Navigation = () => {
  const navigate = useNavigate();
  const overlayPanelRef = useRef<OverlayPanel>(null);
  const user = useAppSelector(selectUserData);
  const [theme, setTheme] = useTheme();

  const handleMenuClick = (path: string) => {
    navigate(path);
    overlayPanelRef.current?.hide();
  };

  const confirm = () =>
    confirmDialog({
      message: 'Are you sure you want to logout?',
      header: 'Logout',
      icon: 'pi pi-exclamation-triangle',
      accept: () => navigate('auth/logout'),
    });

  const MenuItem: FC<{ children: ReactNode; className?: string }> = ({ children, className }) => (
    <div className={`py-3 px-5 gap-2 flex items-center justify-between ${className}`}>
      {children}
    </div>
  );

  return (
    <>
      <ConfirmDialog />
      <Menubar
        className='rounded-none border-0 px-6'
        model={[
          { label: 'Roles', icon: 'pi pi-tag', command: () => navigate('roles') },
          { label: 'Users', icon: 'pi pi-user', command: () => navigate('users') },
          {
            label: 'Market',
            icon: 'pi pi-shopping-bag',
            items: [
              { label: 'Taxes', command: () => navigate('taxes') },
              { label: 'Market Places', command: () => navigate('market-places') },
              { label: 'Marketables', command: () => navigate('marketables') },
            ],
          },
          {
            label: 'Service',
            icon: 'pi pi-shopping-cart',
            items: [
              { label: 'Manufacturers', command: () => navigate('manufacturers') },
              { label: 'Products', command: () => navigate('products') },
            ],
          },
        ]}
        start={<img alt='logo' src='vite.svg' height='40' className='mr-2' />}
        end={
          <div className='flex items-center gap-2'>
            <Button
              severity='secondary'
              text
              rounded
              icon='pi pi-cog'
              outlined
              className='w-8 h-8'
              onClick={() => navigate('settings')}
            />
            <Button
              severity='secondary'
              text
              rounded
              outlined
              className='w-8 h-8 flex justify-center items-center p-0'
              onClick={(e) => overlayPanelRef.current?.toggle(e)}
            >
              <Avatar className='h-full w-full' label='P' size='normal' shape='circle' />
            </Button>
            <OverlayPanel
              aria-modal
              pt={{ content: { className: 'p-0' } }}
              ref={overlayPanelRef}
              dismissable
            >
              <Menu
                className='border-none'
                model={[
                  {
                    label: 'Profile',
                    icon: 'pi pi-user',
                    command: () => handleMenuClick('profile'),
                  },
                  {
                    template: () => (
                      <MenuItem>
                        <div className='flex items-center gap-2 select-none'>
                          <i className='pi pi-moon' />
                          Theme
                        </div>
                        <InputSwitch
                          checked={theme === 'dark'}
                          onChange={(e) => setTheme(e.value ? 'dark' : 'light')}
                        />
                      </MenuItem>
                    ),
                  },
                  { separator: true },
                  { label: 'Logout', icon: 'pi pi-sign-out', command: () => confirm() },
                  ...(user.token
                    ? [
                        { separator: true },
                        {
                          template: () => (
                            <MenuItem className='overflow-hidden'>
                              <div className='flex gap-2 items-center'>
                                <i className='pi pi-envelope' />
                                {user.credentials?.email}
                              </div>
                            </MenuItem>
                          ),
                        },
                      ]
                    : []),
                ]}
              />
            </OverlayPanel>
          </div>
        }
      />
    </>
  );
};
