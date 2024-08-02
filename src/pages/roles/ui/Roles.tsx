import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import { useEffect, useState } from 'react';
import { ErrorResponse } from 'react-router-dom';
import { RoleForm } from '@/features/role-form';
import {
  Role,
  RoleCreateRequest,
  useCreateRoleMutation,
  useDeleteRoleMutation,
  useGetRolesQuery,
  useUpdateRoleMutation,
} from '@/entities/roles';
import { useToast } from '@/shared/ui';

import styles from './Roles.module.css';

export const Roles = () => {
  const [addRoleDialog, setAddRoleDialog] = useState(false);
  const [editRoleDialog, setEditRoleDialog] = useState<Role | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const { toastRef, showSuccess, showError } = useToast();
  const { data, error, refetch } = useGetRolesQuery();
  const [roles, setRoles] = useState<Role[] | null>(data || null);
  const [[createRole], [updateRole], [deleteRole]] = [
    useCreateRoleMutation(),
    useUpdateRoleMutation(),
    useDeleteRoleMutation(),
  ];

  const closeEditRoleDialog = () => {
    setEditRoleDialog(null);
    setSelectedRole(null);
  };

  const closeCreateRoleDialog = () => {
    setAddRoleDialog(false);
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
    await updateRole({ id: editRoleDialog!.id, ...roleEditRequest }).unwrap();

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
    <>
      <Dialog
        header='Create role'
        draggable={false}
        visible={addRoleDialog}
        onHide={closeCreateRoleDialog}
      >
        <RoleForm
          setVisible={setAddRoleDialog} // TODO: refactor this component
          actionButtonLabel='Create'
          handleAction={handleCreateRole}
          showSuccess={showSuccess}
          showError={showError}
        />
      </Dialog>
      <Dialog
        header={`Edit role #${editRoleDialog?.name}`}
        draggable={false}
        visible={editRoleDialog !== null}
        onHide={closeEditRoleDialog}
      >
        <RoleForm
          setVisible={closeEditRoleDialog}
          actionButtonLabel='Edit'
          handleAction={handleEditRole}
          showSuccess={showSuccess}
          showError={showError}
        />
      </Dialog>
      <header className={styles.head}>
        <h1>Roles</h1>
        <Button onClick={() => setAddRoleDialog(true)}>Add</Button>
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
          <Column
            pt={{ bodyCell: { className: styles.tableCell } }}
            sortable
            field='name'
            header='Name'
          ></Column>
          <Column
            pt={{ bodyCell: { className: styles.tableCell } }}
            sortable
            field='type'
            header='Type'
          ></Column>
          <Column
            body={(role: Role) => (
              <Button
                icon='pi pi-pencil'
                rounded
                outlined
                onClick={() => setEditRoleDialog(role)}
              />
            )}
            headerStyle={{ width: '10%', minWidth: '8rem' }}
            bodyStyle={{ textAlign: 'center' }}
          ></Column>
        </DataTable>
      )}
      <Toast ref={toastRef} />
    </>
  );
};
