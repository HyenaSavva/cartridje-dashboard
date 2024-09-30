import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { useEffect, useState } from 'react';
import { OrganizationForm } from '@/features/organization-form';
import {
  Organization,
  useGetOrganizationsQuery,
  OrganizationCreateRequest,
  useCreateOrganizationMutation,
  useDeleteOrganizationMutation,
  useUpdateOrganizationMutation,
} from '@/entities/organizations';
import { useToast } from '@/shared/ui';

import styles from './Organizations.module.css';

const cellPassThroughProps = { bodyCell: { className: styles.tableCell } };

export const Organizations = () => {
  const { data, error, refetch } = useGetOrganizationsQuery();
  const { showSuccess, showError } = useToast();
  const [isVisible, setIsVisible] = useState({ add: false, edit: false });
  const [editOrganization, setEditOrganization] = useState<Organization | null>(null);
  const [selectedOrganization, setSelectedOrganization] = useState<Organization | null>(null);
  const [Organizations, setOrganizations] = useState<Organization[] | null>(data || null);
  const [createOrganization] = useCreateOrganizationMutation();
  const [updateOrganization] = useUpdateOrganizationMutation();
  const [deleteOrganization] = useDeleteOrganizationMutation();

  const hide = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: false }));
  };

  const openDialog = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: true }));
    setSelectedOrganization(null);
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
      setOrganizations(data);
    }
  }, [data]);

  const handleCreateOrganization = async (OrganizationCreateRequest: OrganizationCreateRequest) =>
    await createOrganization(OrganizationCreateRequest).unwrap();

  const handleEditOrganization = async (OrganizationEditRequest: OrganizationCreateRequest) =>
    await updateOrganization({ id: editOrganization!.id, ...OrganizationEditRequest }).unwrap();

  const buttonRight = (
    <Button
      type='button'
      icon='pi pi-trash'
      disabled={!selectedOrganization}
      onClick={async () => {
        try {
          await deleteOrganization(selectedOrganization!.id).unwrap();
          setSelectedOrganization(null);
          showSuccess('Organization deleted successfully');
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
        header='Create organization'
        draggable={false}
        visible={isVisible['add']}
        onHide={() => hide('add')}
      >
        <OrganizationForm
          hideForm={() => hide('add')}
          actionButtonLabel='Create'
          handleAction={handleCreateOrganization}
        />
      </Dialog>
      <Dialog
        header={`Edit Organization #${editOrganization?.inn}`}
        draggable={false}
        visible={isVisible['edit']}
        onHide={() => hide('edit')}
      >
        <OrganizationForm
          hideForm={() => hide('edit')}
          actionButtonLabel='Edit'
          handleAction={handleEditOrganization}
        />
      </Dialog>
      <header className={styles.head}>
        <h1>Organizations</h1>
        <Button onClick={() => openDialog('add')}>Add</Button>
      </header>
      {Organizations && (
        <DataTable
          removableSort
          scrollable
          showGridlines
          selectionMode='single'
          selection={selectedOrganization!}
          onSelectionChange={(e) => setSelectedOrganization(e.value)}
          onRowUnselect={() => setSelectedOrganization(null)}
          metaKeySelection={false}
          paginatorLeft={<></>}
          paginatorRight={buttonRight}
          value={Organizations}
          className={styles.table}
          rows={10}
          rowsPerPageOptions={[10, 25, 50]}
          paginator
        >
          <Column
            pt={cellPassThroughProps}
            sortable
            align='center'
            field='inn'
            header='INN'
          ></Column>
          <Column
            pt={cellPassThroughProps}
            sortable
            align='center'
            field='bic'
            header='BIC'
          ></Column>
          <Column
            pt={cellPassThroughProps}
            sortable
            align='center'
            field='checking'
            header='Checking'
          ></Column>
          <Column
            body={(Organization: Organization) => (
              <Button
                icon='pi pi-pencil'
                rounded
                outlined
                onClick={() => {
                  setEditOrganization(Organization);
                  openDialog('edit');
                }}
              />
            )}
            headerStyle={{ width: '10%', minWidth: '8rem' }}
            bodyStyle={{ textAlign: 'center' }}
          ></Column>
        </DataTable>
      )}
    </>
  );
};
