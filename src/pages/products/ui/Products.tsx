import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { useEffect, useState } from 'react';
import { ProductForm } from '@/features/product-form';
import {
  ProductRequest,
  useCreateProductMutation,
  useDeleteProductMutation,
  useGetProductsQuery,
  useUpdateProductMutation,
  type Product,
} from '@/entities/products';
import { MotionFallback, useToast } from '@/shared/ui';
import { imageBodyTemplate, priceBodyTemplate } from '../lib';

import styles from './Products.module.css';

export const Products = () => {
  const { data, error, refetch } = useGetProductsQuery();
  const { showError, showInfo, showSuccess } = useToast();
  const [isVisible, setIsVisible] = useState({ add: false, edit: false });
  const [products, setProducts] = useState<Product[] | null>(data || null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [deleteProduct] = useDeleteProductMutation();
  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();

  const hide = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: false }));
    setSelectedProduct(null);
  };

  const openDialog = (dialogType: 'add' | 'edit') => {
    setIsVisible((prev) => ({ ...prev, [dialogType]: true }));
  };

  useEffect(() => {
    (async () => {
      await refetch();
      error && showError('Failed to fetch products');
    })();
  }, []);

  useEffect(() => {
    data && setProducts(data);
  }, [data]);

  const handleDeleteProduct = async () => {
    try {
      await deleteProduct({ id: selectedProduct!.id }).unwrap();
      setSelectedProduct(null);
      showSuccess('Product deleted successfully');
    } catch (err) {
      const message = (err as ErrorResponse).data.message;
      message && showError(message);
    }
  };

  const rightPaginatorTemplate = (
    <section className={styles.options}>
      <Button
        type='button'
        icon='pi pi-pencil'
        disabled={!selectedProduct}
        onClick={() => openDialog('edit')}
      />
      <Button
        type='button'
        icon='pi pi-trash'
        outlined
        disabled={!selectedProduct}
        onClick={handleDeleteProduct}
      />
    </section>
  );

  const leftPaginatorTemplate = (
    <section className={styles.options}>
      <Button type='button' icon='pi pi-plus' onClick={() => openDialog('add')} />
      <Button
        icon='pi pi-file-export'
        className='p-button-help'
        onClick={() =>
          showInfo('Feature have not been implemented yet', {
            summary: `Export doesn't work`,
          })
        }
      />
    </section>
  );

  const handleCreateaProduct = async (productRequest: ProductRequest) =>
    await createProduct(productRequest).unwrap();

  const handleEditProduct = async (productRequest: ProductRequest) =>
    await updateProduct({ id: selectedProduct!.id, ...productRequest }).unwrap();

  return (
    <MotionFallback>
      <Dialog header='Create product' visible={isVisible['add']} onHide={() => hide('add')}>
        <ProductForm
          hideForm={() => hide('add')}
          actionButtonLabel='Create'
          handleAction={handleCreateaProduct}
        />
      </Dialog>

      <Dialog
        header={`Edit ${selectedProduct?.name}`}
        visible={isVisible['edit']}
        onHide={() => hide('edit')}
      >
        <ProductForm
          hideForm={() => hide('edit')}
          actionButtonLabel='Edit'
          product={selectedProduct!}
          handleAction={handleEditProduct}
        />
      </Dialog>

      <div className={styles.container}>
        <h1>Product list</h1>
        <DataTable
          className={styles.table}
          value={products ? products : []}
          scrollable
          showGridlines
          dataKey='id'
          selectionMode='single'
          selection={selectedProduct!}
          onSelectionChange={(e) => setSelectedProduct(e.value)}
          onRowUnselect={() => setSelectedProduct(null)}
          metaKeySelection={false}
          removableSort
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25]}
          paginatorLeft={leftPaginatorTemplate}
          paginatorRight={rightPaginatorTemplate}
        >
          <Column field='id' header='ID' sortable className={styles.input}></Column>
          <Column field='name' header='Name' sortable style={{ minWidth: '16rem' }}></Column>
          <Column field='image' header='Image' body={imageBodyTemplate}></Column>
          <Column
            field='price'
            header='Price'
            body={priceBodyTemplate}
            sortable
            className={styles.price}
          ></Column>
          <Column
            field='categoryId'
            header='Category ID'
            sortable
            className={styles.input}
          ></Column>
          <Column
            field='manufacturerId'
            header='Manufacturer ID'
            sortable
            className={styles.input}
          ></Column>
          <Column
            field='description'
            header='Description'
            style={{ minWidth: '20rem' }}
            bodyClassName={styles.columnLimit}
          ></Column>
          <Column field='model' header='Model' style={{ minWidth: '10rem' }}></Column>
          <Column
            field='currency'
            header='Currency'
            body={(rowData) => rowData.currency.toUpperCase()}
            className={styles.input}
          ></Column>
          <Column field='stock' header='Stock' sortable className={styles.input}></Column>
          <Column
            field='visible'
            header='Visible'
            body={(rowData) => (rowData.visible ? 'Yes' : 'No')}
            className={styles.input}
          ></Column>
        </DataTable>
      </div>
    </MotionFallback>
  );
};
