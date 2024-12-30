import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { useEffect, useState } from 'react';

import { MarketPlacesForm } from '@/features/market-places-form';
import {
  Market,
  MarketRequest,
  UpdateMarketRequest,
  useGetMarketQuery,
  useGetMarketsQuery,
  useUpdateMarketMutation,
} from '@/entities/market-places';
import { MotionFallback, useToast } from '@/shared';

import styles from './MarketPlaces.module.css';

export const MarketPlaces = () => {
  const { data, refetch, error } = useGetMarketsQuery();
  const [selectedMarketPlace, setSelectedMarketPlace] = useState<Market | null>(null);
  const [skipGetMarket, setSkipGetMarket] = useState(true);
  const {
    data: marketPlace,
    isSuccess,
    isError,
  } = useGetMarketQuery({ id: selectedMarketPlace?.id || 0 }, { skip: skipGetMarket });
  const { showError, showSuccess } = useToast();
  const [marketPlaces, setMarketPlaces] = useState<Market[] | []>(data || []);
  const [isVisible, setIsVisible] = useState(false);

  const [updateMarket] = useUpdateMarketMutation();

  const switchDialogState = () => {
    setIsVisible((prev) => !prev);
    setSelectedMarketPlace(null);
  };

  useEffect(() => {
    (async () => {
      await refetch();
      error && showError('Failed to fetch market places');
    })();
  }, []);

  useEffect(() => {
    if (isSuccess)
      return showSuccess(`Market received from server ${JSON.stringify(marketPlace, null, ' ')}`);
    if (isError) return showError('Failed to fetch market');
  }, [isSuccess]);

  useEffect(() => {
    data && setMarketPlaces(data);
  }, [data]);

  const handleUpdateMarket = async (marketRequest: MarketRequest) => {
    const updateMarketRequest: UpdateMarketRequest = {
      id: selectedMarketPlace!.id,
      ...marketRequest,
    };
    return await updateMarket(updateMarketRequest).unwrap();
  };

  const rightPaginatorTemplate = (
    <section className={styles.options}>
      <Button
        type='button'
        icon='pi pi-pencil'
        disabled={!selectedMarketPlace}
        onClick={() => switchDialogState()}
      />
    </section>
  );

  return (
    <MotionFallback>
      <Dialog
        header='Update Market Place'
        visible={isVisible}
        className={styles.dialog}
        onHide={() => switchDialogState()}
      >
        <MarketPlacesForm
          marketPlace={selectedMarketPlace!}
          hideDialog={() => switchDialogState()}
          handleAction={handleUpdateMarket}
          actionButtonLabel='Update'
        />
      </Dialog>
      <h1>Market Places</h1>
      <DataTable
        value={marketPlaces || []}
        showGridlines
        scrollable
        scrollHeight='flex'
        removableSort
        paginator
        rows={10}
        rowsPerPageOptions={[5, 10, 25]}
        selectionMode='single'
        selection={selectedMarketPlace!}
        onSelectionChange={(e) => setSelectedMarketPlace(e.value)}
        onRowUnselect={() => setSelectedMarketPlace(null)}
        metaKeySelection={false}
        paginatorRight={rightPaginatorTemplate}
        paginatorLeft={<></>}
        className={styles.table}
      >
        <Column field='id' header='Id' sortable className={styles.input}></Column>
        <Column field='taxId' header='Tax Id' className={styles.input}></Column>
        <Column
          body={(market: Market) => (
            <div className={styles.gap}>
              <Button
                icon='pi pi-external-link'
                rounded
                onClick={() => {
                  setSelectedMarketPlace(market);
                  setSkipGetMarket(false); // actually fetch the user
                }}
              />
            </div>
          )}
        ></Column>
      </DataTable>
    </MotionFallback>
  );
};
