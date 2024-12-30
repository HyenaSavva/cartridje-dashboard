import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { Tag } from 'primereact/tag';
import { useEffect, useState } from 'react';
import { TaxForm } from '@/features/tax-form';
import {
  Tax,
  CreateTaxRequest,
  DeleteTaxRequest,
  UpdateTaxRequest,
  useCreateTaxMutation,
  useDeleteTaxMutation,
  useGetTaxesQuery,
  useUpdateTaxMutation,
  StatusSeverity,
} from '@/entities/tax';
import { useToast, MotionFallback } from '@/shared';

import styles from './Taxes.module.css';

export const Taxes = () => {
  const { data, refetch, error } = useGetTaxesQuery();
  const { showError, showSuccess } = useToast();
  const [taxes, setTaxes] = useState<Tax[] | []>(data || []);
  const [selectedTax, setSelectedTax] = useState<Tax | null>(null);
  const [isVisible, setIsVisible] = useState({ add: false, edit: false });

  const [createTax] = useCreateTaxMutation();
  const [updateTax] = useUpdateTaxMutation();
  const [deleteTax] = useDeleteTaxMutation();

  const openDialog = (dialogType: 'add' | 'edit') =>
    setIsVisible((prev) => ({ ...prev, [dialogType]: true }));

  const hideDialog = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: false }));
    setSelectedTax(null);
  };

  useEffect(() => {
    (async () => {
      await refetch();
      error && showError('Failed to fetch taxes');
    })();
  }, []);

  useEffect(() => {
    data && setTaxes(data);
  }, [data]);

  const handleCreateTax = async (taxRequest: CreateTaxRequest) =>
    await createTax(taxRequest).unwrap();

  const handleUpdateTax = async (taxRequest: CreateTaxRequest) => {
    const updateTaxRequest: UpdateTaxRequest = { id: selectedTax!.id, ...taxRequest };
    return await updateTax(updateTaxRequest).unwrap();
  };

  const handleDeleteTax = async () => {
    try {
      const deleteTaxRequest: DeleteTaxRequest = { id: selectedTax!.id };
      await deleteTax(deleteTaxRequest);
      showSuccess();
    } catch (err) {
      const message = (err as ErrorResponse).data.message;
      showError(message);
    } finally {
      setSelectedTax(null);
    }
  };

  const rightPaginatorTemplate = (
    <section className={styles.options}>
      <Button
        type='button'
        icon='pi pi-pencil'
        disabled={!selectedTax}
        onClick={() => openDialog('edit')}
      />
      <Button
        type='button'
        icon='pi pi-trash'
        outlined
        disabled={!selectedTax}
        onClick={handleDeleteTax}
      />
    </section>
  );

  const leftPaginatorTemplate = (
    <section className={styles.options}>
      <Button type='button' icon='pi pi-plus' onClick={() => openDialog('add')} />
    </section>
  );

  const bodyTypeTemplate = (tax: Tax) => (
    <Tag value={tax.type} severity={StatusSeverity[tax.type]} />
  );

  return (
    <MotionFallback>
      <Dialog
        header='Add Tax'
        visible={isVisible.add}
        className={styles.dialog}
        onHide={() => hideDialog('add')}
      >
        <TaxForm
          hideDialog={() => hideDialog('add')}
          handleAction={handleCreateTax}
          actionButtonLabel='Create'
        />
      </Dialog>
      <Dialog
        header='Update Tax'
        visible={isVisible.edit}
        className={styles.dialog}
        onHide={() => hideDialog('edit')}
      >
        <TaxForm
          tax={selectedTax!}
          hideDialog={() => hideDialog('edit')}
          handleAction={handleUpdateTax}
          actionButtonLabel='Update'
        />
      </Dialog>
      <h1>Taxes</h1>
      <DataTable
        value={taxes}
        showGridlines
        scrollable
        scrollHeight='flex'
        removableSort
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25]}
        selectionMode='single'
        selection={selectedTax!}
        onSelectionChange={(e) => setSelectedTax(e.value)}
        onRowUnselect={() => setSelectedTax(null)}
        metaKeySelection={false}
        paginatorRight={rightPaginatorTemplate}
        paginatorLeft={leftPaginatorTemplate}
        className={styles.table}
      >
        <Column field='name' header='Name' sortable></Column>
        <Column
          field='percent'
          header='Percent'
          align='center'
          sortable
          dataType='numeric'
        ></Column>
        <Column field='type' header='Type' sortable align='center' body={bodyTypeTemplate}></Column>
      </DataTable>
    </MotionFallback>
  );
};
