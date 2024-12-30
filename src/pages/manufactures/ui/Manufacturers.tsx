import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { useEffect, useState } from 'react';
import { ErrorResponse } from 'react-router-dom';
import { ManufacturerForm } from '@/features/manufacturer-form';
import {
  useGetManufacturersQuery,
  Manufacturer,
  useDeleteManufacturerMutation,
  useUpdateManufacturerMutation,
  ManufacturerCreateRequest,
  useCreateManufacturerMutation,
} from '@/entities/manufacturers';
import { MotionFallback, useToast } from '@/shared/ui';
import { imageBodyTemplate } from '../lib';

import styles from './Manufacturers.module.css';

export const Manufacturers = () => {
  const [isVisible, setIsVisible] = useState({ add: false, edit: false });
  const { error, data, refetch } = useGetManufacturersQuery();

  const [manufacturers, setManufacturers] = useState<Manufacturer[] | null>(data || null);
  const [selectedManufacturer, setSelectedManufacturer] = useState<Manufacturer | null>(null);
  const [editManufacturer, setEditManufacturer] = useState<Manufacturer | null>(null);
  const { showError, showSuccess } = useToast();
  const [updateManufacturer] = useUpdateManufacturerMutation();
  const [deleteManufacturer] = useDeleteManufacturerMutation();
  const [createManufacturer] = useCreateManufacturerMutation();

  const hide = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: false }));
  };

  const openDialog = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: true }));
    setSelectedManufacturer(null);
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
      setManufacturers(data);
    }
  }, [data]);

  const handleCreateManufacturer = async (ManufacturerCreateRequest: ManufacturerCreateRequest) =>
    await createManufacturer(ManufacturerCreateRequest).unwrap();

  const handleEditManufacturer = async (ManufacturerEditRequest: ManufacturerCreateRequest) =>
    await updateManufacturer({ id: editManufacturer!.id, ...ManufacturerEditRequest }).unwrap();

  const buttonLeft = (
    <Button type='button' icon='pi pi-refresh' text onClick={async () => await refetch()} />
  );
  const buttonRight = (
    <Button
      type='button'
      icon='pi pi-trash'
      disabled={!selectedManufacturer}
      onClick={async () => {
        try {
          await deleteManufacturer(selectedManufacturer!.id).unwrap();
          setSelectedManufacturer(null);
          showSuccess('Manufacturer deleted successfully');
        } catch (err) {
          const message = (err as ErrorResponse).data.message;
          showError(message);
        }
      }}
    />
  );

  return (
    <MotionFallback>
      <Dialog
        header='Create Manufacturer'
        draggable={false}
        visible={isVisible['add']}
        onHide={() => hide('add')}
      >
        <ManufacturerForm
          hideForm={() => hide('add')}
          actionButtonLabel='Create'
          handleAction={handleCreateManufacturer}
        />
      </Dialog>
      <Dialog
        header={`Edit Manufacturer #${editManufacturer?.name}`}
        draggable={false}
        visible={isVisible['edit']}
        onHide={() => hide('edit')}
      >
        <ManufacturerForm
          hideForm={() => hide('edit')}
          actionButtonLabel='Edit'
          handleAction={handleEditManufacturer}
        />
      </Dialog>
      <header className={styles.head}>
        <h1>Manufacturers</h1>
        <Button onClick={() => openDialog('add')}>Add</Button>
      </header>
      {manufacturers && (
        <DataTable
          className={styles.table}
          removableSort
          scrollable
          showGridlines
          selectionMode='single'
          selection={selectedManufacturer!}
          onSelectionChange={(e) => setSelectedManufacturer(e.value)}
          value={manufacturers}
          dataKey='id'
          rows={10}
          rowsPerPageOptions={[10, 25, 50]}
          paginator
          paginatorLeft={buttonLeft}
          paginatorRight={buttonRight}
        >
          <Column sortable field='name' header='Name'></Column>
          <Column
            header='Image'
            body={imageBodyTemplate}
            headerStyle={{ width: '10%', minWidth: '6rem' }}
            bodyStyle={{ textAlign: 'center', justifyContent: 'center', padding: '0.25rem 0 0 0' }}
          ></Column>
          <Column
            sortable
            field='description'
            header='Description'
            bodyClassName={styles.description}
          ></Column>
          <Column
            body={(Manufacturer: Manufacturer) => (
              <Button
                icon='pi pi-pencil'
                rounded
                outlined
                onClick={() => {
                  setEditManufacturer(Manufacturer);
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
