import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { useEffect, useState } from 'react';
import { RoleForm } from '@/features/role-form';
import {
  Role,
  RoleCreateRequest,
  useCreateRoleMutation,
  useDeleteRoleMutation,
  useGetRolesQuery,
  useUpdateRoleMutation,
} from '@/entities/roles';
import { MotionFallback, useToast } from '@/shared/ui';

import styles from './Roles.module.css';

const cellPassThroughProps = { bodyCell: { className: styles.tableCell } };

export const Roles = () => {
  const { data, error, refetch } = useGetRolesQuery();
  const { showSuccess, showError } = useToast();
  const [isVisible, setIsVisible] = useState({ add: false, edit: false });
  const [editRole, setEditRole] = useState<Role | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [roles, setRoles] = useState<Role[] | null>(data || null);
  const [createRole] = useCreateRoleMutation();
  const [updateRole] = useUpdateRoleMutation();
  const [deleteRole] = useDeleteRoleMutation();

  const hide = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: false }));
  };

  const openDialog = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: true }));
    setSelectedRole(null);
  };

  useEffect(() => {
    (async () => {
      await refetch();
      if (error as FetchBaseQueryError) {
        showError();
      }
    })();
  }, []);

  useEffect(() => {
    if (data) {
      setRoles(data);
    }
  }, [data]);

  const handleCreateRole = async (roleCreateRequest: RoleCreateRequest) =>
    await createRole(roleCreateRequest).unwrap();

  const handleEditRole = async (roleEditRequest: RoleCreateRequest) =>
    await updateRole({ id: editRole!.id, ...roleEditRequest }).unwrap();

  const buttonRight = (
    <Button
      type='button'
      icon='pi pi-trash'
      disabled={!selectedRole}
      onClick={async () => {
        try {
          await deleteRole(selectedRole!.id).unwrap();
          setSelectedRole(null);
          showSuccess('Role deleted successfully');
        } catch (err) {
          const message = (err as ErrorResponse).data.message;
          showError(message);
        }
      }}
    />
  );

  return (
    <MotionFallback className='flex flex-col gap-4'>
      <Dialog
        header='Create role'
        draggable={false}
        visible={isVisible['add']}
        onHide={() => hide('add')}
      >
        <RoleForm
          hideForm={() => hide('add')}
          actionButtonLabel='Create'
          handleAction={handleCreateRole}
        />
      </Dialog>
      <Dialog
        header={`Edit role #${editRole?.name}`}
        draggable={false}
        visible={isVisible['edit']}
        onHide={() => hide('edit')}
      >
        <RoleForm
          hideForm={() => hide('edit')}
          actionButtonLabel='Edit'
          handleAction={handleEditRole}
        />
      </Dialog>
      <header className={styles.head}>
        <h1>Roles</h1>
        <Button onClick={() => openDialog('add')}>Add</Button>
      </header>
      {roles && (
        <DataTable
          removableSort
          scrollable
          showGridlines
          selectionMode='single'
          selection={selectedRole!}
          onSelectionChange={(e) => setSelectedRole(e.value)}
          onRowUnselect={() => setSelectedRole(null)}
          metaKeySelection={false}
          paginatorLeft={<></>}
          paginatorRight={buttonRight}
          value={roles}
          className={styles.table}
          rows={10}
          rowsPerPageOptions={[10, 25, 50]}
          paginator
        >
          <Column pt={cellPassThroughProps} sortable field='name' header='Name'></Column>
          <Column pt={cellPassThroughProps} sortable field='type' header='Type'></Column>
          <Column
            body={(role: Role) => (
              <Button
                icon='pi pi-pencil'
                rounded
                outlined
                onClick={() => {
                  setEditRole(role);
                  openDialog('edit');
                }}
              />
            )}
            headerStyle={{ width: '10%', minWidth: '8rem' }}
            bodyStyle={{ textAlign: 'center' }}
          ></Column>
        </DataTable>
      )}
    </MotionFallback>
  );
};
