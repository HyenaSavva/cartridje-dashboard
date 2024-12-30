import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { useEffect, useState } from 'react';

import { MarketableForm } from '@/features/marketable-form';
import {
  Marketable,
  UpdateMarketableRequest,
  useGetMarketableQuery,
  useGetMarketablesQuery,
  useUpdateMarketablesMutation,
} from '@/entities/marketables';
import { MotionFallback, useToast } from '@/shared';

import styles from './Marketables.module.css';

export const Marketables = () => {
  const { data, refetch, error } = useGetMarketablesQuery();
  const [selectedMarketable, setSelectedMarketable] = useState<Marketable | null>(null);
  const [skipGetMarketable, setSkipGetMarketble] = useState(true);
  const {
    data: marketPlace,
    isSuccess,
    isError,
  } = useGetMarketableQuery({ id: selectedMarketable?.id || 0 }, { skip: skipGetMarketable });
  const { showError, showSuccess } = useToast();
  const [marketables, setMarketables] = useState<Marketable[] | []>(data || []);
  const [isVisible, setIsVisible] = useState(false);

  const [updateMarket] = useUpdateMarketablesMutation();

  const switchDialogState = () => {
    setIsVisible((prev) => !prev);
    setSelectedMarketable(null);
  };

  useEffect(() => {
    (async () => {
      await refetch();
      error && showError('Failed to fetch marketables');
    })();
  }, []);

  useEffect(() => {
    if (isSuccess)
      return showSuccess(
        `Marketable received from server ${JSON.stringify(marketPlace, null, ' ')}`
      );

    if (isError) return showError('Failed to fetch marketable');
  }, [isSuccess]);

  useEffect(() => {
    data && setMarketables(data);
  }, [data]);

  const handleUpdateMarketable = async (updateMarketableRequest: UpdateMarketableRequest) => {
    updateMarketableRequest.id = selectedMarketable!.id;
    return await updateMarket(updateMarketableRequest).unwrap();
  };

  const rightPaginatorTemplate = (
    <section className={styles.options}>
      <Button
        type='button'
        icon='pi pi-pencil'
        disabled={!selectedMarketable}
        onClick={() => setIsVisible(true)}
      />
    </section>
  );

  return (
    <MotionFallback>
      <Dialog
        header='Update Marketable'
        visible={isVisible}
        className={styles.dialog}
        onHide={switchDialogState}
      >
        <MarketableForm
          marketable={selectedMarketable!}
          hideDialog={switchDialogState}
          handleAction={handleUpdateMarketable}
          actionButtonLabel='Update'
        />
      </Dialog>
      <h1>Marketables</h1>
      <DataTable
        value={marketables}
        showGridlines
        scrollable
        scrollHeight='flex'
        removableSort
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25]}
        selectionMode='single'
        selection={selectedMarketable!}
        onSelectionChange={(e) => setSelectedMarketable(e.value)}
        onRowUnselect={() => setSelectedMarketable(null)}
        metaKeySelection={false}
        paginatorRight={rightPaginatorTemplate}
        paginatorLeft={<></>}
        className={styles.table}
      >
        <Column field='id' header='Id' sortable align='center' className={styles.input}></Column>
        <Column
          body={(marketable: Marketable) => (
            <div className={styles.gap}>
              <Button
                icon='pi pi-external-link'
                rounded
                onClick={() => {
                  setSelectedMarketable(marketable);
                  setSkipGetMarketble(false); // actually fetch the user
                }}
              />
            </div>
          )}
        ></Column>
      </DataTable>
    </MotionFallback>
  );
};
