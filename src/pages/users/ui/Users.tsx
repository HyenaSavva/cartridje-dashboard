import { Avatar } from 'primereact/avatar';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { Tag } from 'primereact/tag';
import { useEffect, useState } from 'react';
import { UsersForm } from '@/features/users-form';
import {
  User,
  StatusSeverity,
  useGetUsersQuery,
  UserCreateRequest,
  useCreateUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
  useGetUserQuery,
} from '@/entities/users';
import { MotionFallback, useToast } from '@/shared/ui';

import styles from './Users.module.css';

export const Users = () => {
  const { data, error, refetch } = useGetUsersQuery();
  const { showError, showSuccess } = useToast();
  const [isVisible, setIsVisible] = useState({ add: false, edit: false });
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [users, setUsers] = useState(data);
  const [skipGetUser, setSkipGetUser] = useState(true);
  const { data: user, isSuccess } = useGetUserQuery(
    { id: selectedUser?.id || 0 },
    { skip: skipGetUser }
  );
  const [createUser] = useCreateUserMutation();
  const [updateUser] = useUpdateUserMutation();
  const [deleteUser] = useDeleteUserMutation();

  const hide = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: false }));
    setSelectedUser(null);
  };

  const openDialog = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: true }));
  };

  useEffect(() => {
    (async () => {
      await refetch();
      error && showError('Failed to fetch users');
    })();
  }, []);

  useEffect(() => {
    data && setUsers(data);
  }, [data]);

  useEffect(() => {
    if (isSuccess) showSuccess(`User received from server ${JSON.stringify(user, null, ' ')}`);
  }, [isSuccess]);

  const headerTemplate = (user: User) => {
    return (
      <div className={styles.cellHeader}>
        <Avatar
          icon='pi pi-user'
          size='normal'
          image='https://e7.pngegg.com/pngimages/931/209/png-clipart-computer-icons-symbol-avatar-logo-person-with-helmut-miscellaneous-black.png'
          shape='circle'
        />
        <span className='font-bold'>{user.name}</span>
      </div>
    );
  };

  const buttonRight = (
    <Button
      type='button'
      icon='pi pi-trash'
      disabled={!selectedUser}
      onClick={async () => {
        try {
          await deleteUser({ id: selectedUser!.id }).unwrap();
          setSelectedUser(null);
          showSuccess('User deleted successfully');
        } catch (err) {
          const message = (err as ErrorResponse).data.message;
          showError(message);
        }
      }}
    />
  );

  const statusBodyTemplate = (rowData: User) => {
    const severity = StatusSeverity[rowData.state];
    return <Tag value={rowData.state} severity={severity} />;
  };

  const handleCreateUser = async (userCreateRequest: UserCreateRequest) =>
    await createUser(userCreateRequest).unwrap();

  const handleEditUser = async (UserEditRequest: UserCreateRequest) =>
    await updateUser({ id: selectedUser!.id, ...UserEditRequest }).unwrap();

  return (
    <MotionFallback>
      <Dialog header='Create User' visible={isVisible['add']} onHide={() => hide('add')}>
        <UsersForm
          hideForm={() => hide('add')}
          actionButtonLabel='Create'
          user={selectedUser!}
          handleAction={handleCreateUser}
        />
      </Dialog>

      <Dialog
        header={`Edit ${selectedUser?.name}`}
        visible={isVisible['edit']}
        onHide={() => hide('edit')}
      >
        <UsersForm
          hideForm={() => hide('edit')}
          actionButtonLabel='Edit'
          user={selectedUser!}
          handleAction={handleEditUser}
        />
      </Dialog>

      <header className={styles.head}>
        <h1>Users</h1>
        <Button onClick={() => openDialog('add')}>Add</Button>
      </header>

      <DataTable
        className={styles.table}
        value={users}
        rowGroupMode='subheader'
        groupRowsBy='name'
        showGridlines
        selectionMode='single'
        selection={selectedUser!}
        onSelectionChange={(e) => setSelectedUser(e.value)}
        onRowUnselect={() => setSelectedUser(null)}
        metaKeySelection={false}
        removableSort
        scrollable
        scrollHeight='100%'
        paginatorLeft={<></>}
        paginatorRight={buttonRight}
        rows={10}
        rowsPerPageOptions={[10, 25, 50]}
        paginator
        rowGroupHeaderTemplate={headerTemplate}
        tableStyle={{ minWidth: '50rem' }}
      >
        <Column field='name' header='Name' sortable style={{ minWidth: '200px' }}></Column>
        <Column field='email' header='Email' sortable style={{ minWidth: '200px' }}></Column>
        <Column
          field='state'
          header='State'
          bodyStyle={{ textAlign: 'center' }}
          body={statusBodyTemplate}
          style={{ minWidth: '200px' }}
        ></Column>
        <Column field='roleId' header='Role ID' bodyStyle={{ textAlign: 'center' }}></Column>
        <Column
          body={(user: User) => (
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
              <Button
                icon='pi pi-pencil'
                rounded
                outlined
                onClick={() => {
                  setSelectedUser(user);
                  openDialog('edit');
                }}
              />

              <Button
                icon='pi pi-external-link'
                rounded
                onClick={() => {
                  setSelectedUser(user);
                  setSkipGetUser(false); // actually fetch the user
                }}
              />
            </div>
          )}
        ></Column>
      </DataTable>
    </MotionFallback>
  );
};
