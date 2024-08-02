import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { Toast } from 'primereact/toast';
import { useEffect, useState } from 'react';
import { ErrorResponse } from 'react-router-dom';
import { CategoryForm } from '@/features/category-form';
import {
  Category,
  CategoryCreateRequest,
  useCreateCategoryMutation,
  useDeleteCategoryMutation,
  useGetCategoriesQuery,
  useUpdateCategoryMutation,
} from '@/entities/categories';
import { useToast } from '@/shared/ui';

import styles from './Categories.module.css';

export const Categories = () => {
  const [addCategoryDialog, setAddCategoryDialog] = useState(false);
  const [editCategoryDialog, setEditCategoryDialog] = useState<Category | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const { toastRef, showSuccess, showError } = useToast();
  const { data, error, refetch } = useGetCategoriesQuery();
  const [categories, setCategories] = useState<Category[] | null>(data || null);
  const [[createCategory], [updateCategory], [deleteCategory]] = [
    useCreateCategoryMutation(),
    useUpdateCategoryMutation(),
    useDeleteCategoryMutation(),
  ];

  const closeEditCategoryDialog = () => {
    setEditCategoryDialog(null);
    setSelectedCategory(null);
  };

  const closeCreateCategoryDialog = () => {
    setAddCategoryDialog(false);
    setSelectedCategory(null);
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
      setCategories(data);
    }
  }, [data]);

  const handleCreateCategory = async (categoryCreateRequest: CategoryCreateRequest) =>
    await createCategory(categoryCreateRequest).unwrap();

  const handleEditCategory = async (categoryEditRequest: CategoryCreateRequest) =>
    await updateCategory({ id: editCategoryDialog!.id, ...categoryEditRequest }).unwrap();

  const buttonRight = (
    <Button
      type='button'
      icon='pi pi-trash'
      disabled={!selectedCategory}
      onClick={async () => {
        try {
          await deleteCategory(selectedCategory!.id).unwrap();
          setSelectedCategory(null);
          showSuccess('Category deleted successfully');
        } catch (err) {
          const message = (err as ErrorResponse).data.message;
          showError(message);
        }
      }}
    />
  );

  const imageBodyTemplate = ({ image }: Category) => (
    <img src={image} alt={image} width={80} height={70} style={{ objectFit: 'cover' }} />
  );

  return (
    <>
      <Dialog
        header='Create category'
        draggable={false}
        visible={addCategoryDialog}
        onHide={closeCreateCategoryDialog}
      >
        <CategoryForm
          setVisible={setAddCategoryDialog} // TODO: refactor this component
          actionButtonLabel='Create'
          handleAction={handleCreateCategory}
          showSuccess={showSuccess}
          showError={showError}
        />
      </Dialog>
      <Dialog
        header={`Edit category #${editCategoryDialog?.name}`}
        draggable={false}
        visible={editCategoryDialog !== null}
        onHide={closeEditCategoryDialog}
      >
        <CategoryForm
          setVisible={closeEditCategoryDialog}
          actionButtonLabel='Edit'
          handleAction={handleEditCategory}
          showSuccess={showSuccess}
          showError={showError}
        />
      </Dialog>
      <header className={styles.head}>
        <h1>Categories</h1>
        <Button onClick={() => setAddCategoryDialog(true)}>Add</Button>
      </header>
      {categories && (
        <DataTable
          removableSort
          scrollable
          showGridlines
          selectionMode='single'
          selection={selectedCategory!}
          onSelectionChange={(e) => setSelectedCategory(e.value)}
          onRowUnselect={() => setSelectedCategory(null)}
          metaKeySelection={false}
          paginatorLeft={<></>}
          paginatorRight={buttonRight}
          value={categories}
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
            field='description'
            header='Description'
          ></Column>
          <Column
            header='Image'
            body={imageBodyTemplate}
            headerStyle={{ width: '10%', minWidth: '6rem' }}
            bodyStyle={{ textAlign: 'center', justifyContent: 'center', padding: '0.25rem 0 0 0' }}
          ></Column>
          <Column
            body={(Category: Category) => (
              <Button
                icon='pi pi-pencil'
                rounded
                outlined
                onClick={() => setEditCategoryDialog(Category)}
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
