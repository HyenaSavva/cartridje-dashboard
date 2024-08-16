import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { useEffect, useState } from 'react';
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

const cellPassThroughProps = { bodyCell: { className: styles.tableCell } };

export const Categories = () => {
  const { data, error, refetch } = useGetCategoriesQuery();
  const { showSuccess, showError } = useToast();
  const [isVisible, setIsVisible] = useState({ add: false, edit: false });
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [categories, setCategories] = useState<Category[] | null>(data || null);
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const hide = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: false }));
  };

  const openDialog = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: true }));
    setSelectedCategory(null);
  };

  useEffect(() => {
    (async () => {
      await refetch();
      if (error) {
        showError((error as ErrorResponse).data.message);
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
    await updateCategory({ id: editCategory!.id, ...categoryEditRequest }).unwrap();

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
        visible={isVisible['add']}
        onHide={() => hide('add')}
      >
        <CategoryForm
          hideForm={() => hide('add')}
          actionButtonLabel='Create'
          handleAction={handleCreateCategory}
        />
      </Dialog>
      <Dialog
        header={`Edit category #${editCategory?.name}`}
        draggable={false}
        visible={isVisible['edit']}
        onHide={() => hide('edit')}
      >
        <CategoryForm
          hideForm={() => hide('edit')}
          actionButtonLabel='Edit'
          handleAction={handleEditCategory}
        />
      </Dialog>
      <header className={styles.head}>
        <h1>Categories</h1>
        <Button onClick={() => openDialog('add')}>Add</Button>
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
          <Column pt={cellPassThroughProps} sortable field='name' header='Name'></Column>
          <Column
            pt={cellPassThroughProps}
            sortable
            field='description'
            header='Description'
          ></Column>
          <Column
            header='Image'
            body={imageBodyTemplate}
            headerClassName={styles.header}
            bodyClassName={styles.body}
          ></Column>
          <Column
            body={(category: Category) => (
              <Button
                icon='pi pi-pencil'
                rounded
                outlined
                onClick={() => {
                  setEditCategory(category);
                  openDialog('edit');
                }}
              />
            )}
            headerStyle={{ width: '10%' }}
            bodyStyle={{ textAlign: 'center' }}
          ></Column>
        </DataTable>
      )}
    </>
  );
};
