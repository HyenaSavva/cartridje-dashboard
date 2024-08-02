import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable, DataTableRowEditCompleteEvent } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import { useEffect, useState } from 'react';
import { ErrorResponse } from 'react-router-dom';
import { ManufacturerAddForm } from '@/features/manufacturer-add-form';
import {
  useGetManufacturersQuery,
  Manufacturer,
  useDeleteManufacturerMutation,
  usePatchManufacturerMutation,
} from '@/entities/manufacturers';
import { useToast } from '@/shared/ui';
import { imageBodyTemplate, areaEditor, textEditor } from '../lib';

import styles from './Manufacturers.module.css';

export const Manufacturers = () => {
  const [visible, setVisible] = useState(false);
  const { error, data, refetch } = useGetManufacturersQuery();
  const [patchManufacturer] = usePatchManufacturerMutation();
  const [deleteManufacturer] = useDeleteManufacturerMutation();
  const [manufacturers, setManufacturers] = useState<Manufacturer[] | null>(data || null);
  const [selectedManufacturer, setSelectedManufacturer] = useState<Manufacturer | null>(null);
  const { toastRef, showToast } = useToast();

  useEffect(() => {
    refetch();
    if (data) {
      setManufacturers(data);
    }
  }, []);

  useEffect(() => {
    if (error) {
      const message = (error as ErrorResponse).data.message;
      showToast({ severity: 'error', summary: 'Error', message });
    }
  }, [error, showToast]);

  const handleRefetch = async () => {
    await refetch();
    setSelectedManufacturer(null);
  };

  const onRowEditComplete = async (e: DataTableRowEditCompleteEvent) => {
    const { newData } = e;
    const { id, description, name, image } = newData;

    if (!description || !name) {
      return showToast({
        severity: 'error',
        summary: 'Error',
        message: 'Name and description must be filled.',
      });
    }

    try {
      await patchManufacturer({ id, data: { description, name, image } });
      await handleRefetch();
      showToast({
        severity: 'success',
        summary: 'Success',
        message: 'Manufacturer updated successfully.',
      });
    } catch (err) {
      const message = (err as ErrorResponse).data.message;
      showToast({ severity: 'error', summary: 'Error', message });
    }
  };

  const buttonLeft = <Button type='button' icon='pi pi-refresh' text onClick={handleRefetch} />;
  const buttonRight = (
    <Button
      type='button'
      icon='pi pi-trash'
      disabled={!selectedManufacturer}
      onClick={async () => {
        try {
          selectedManufacturer && (await deleteManufacturer(selectedManufacturer.id));
          await handleRefetch();
        } catch (err) {
          const message = (err as ErrorResponse).data.message;
          showToast({ severity: 'error', summary: 'Error', message });
        }
      }}
    />
  );

  return (
    <>
      <Dialog
        header='Header'
        visible={visible}
        style={{ width: '50vw' }}
        onHide={() => setVisible(false)}
      >
        {/* @ts-expect-error - setManufacturers dispatch type */}
        <ManufacturerAddForm setManufacturers={setManufacturers} />
      </Dialog>
      <header className={styles.head}>
        <h1>Manufacturers</h1>
        <Button onClick={() => setVisible(true)}>Add</Button>
      </header>
      {manufacturers && (
        <DataTable
          pt={{ root: { className: styles.table } }}
          removableSort
          scrollable
          showGridlines
          editMode='row'
          onRowEditComplete={onRowEditComplete}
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
          <Column
            pt={{ bodyCell: { className: styles.tableCell } }}
            sortable
            field='name'
            editor={(options) => textEditor(options)}
            header='Name'
          ></Column>
          <Column
            header='Image'
            body={imageBodyTemplate}
            headerStyle={{ width: '10%', minWidth: '6rem' }}
            bodyStyle={{ textAlign: 'center', justifyContent: 'center', padding: '0.25rem 0 0 0' }}
          ></Column>
          <Column
            pt={{ bodyCell: { className: styles.tableCell } }}
            sortable
            field='description'
            editor={(options) => areaEditor(options)}
            header='Description'
          ></Column>
          <Column
            rowEditor
            headerStyle={{ width: '10%', minWidth: '8rem' }}
            bodyStyle={{ textAlign: 'center' }}
          ></Column>
        </DataTable>
      )}
      <Toast ref={toastRef} />
    </>
  );
};
