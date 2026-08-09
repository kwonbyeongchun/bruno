import React from 'react';
import { Trans, useTranslation } from 'react-i18next';
import Modal from 'components/Modal';
import { isItemAFolder } from 'utils/tabs';
import { useDispatch } from 'react-redux';
import { deleteItem, closeTabs } from 'providers/ReduxStore/slices/collections/actions';
import { recursivelyGetAllItemUids } from 'utils/collections';
import StyledWrapper from './StyledWrapper';
import toast from 'react-hot-toast';

const DeleteCollectionItem = ({ onClose, item, collectionUid }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const isFolder = isItemAFolder(item);
  const onConfirm = () => {
    dispatch(deleteItem(item.uid, collectionUid)).then(() => {
      if (isFolder) {
        // close all tabs that belong to the folder
        // including the folder itself and its children
        const tabUids = [...recursivelyGetAllItemUids(item.items), item.uid];

        dispatch(
          closeTabs({
            tabUids: tabUids
          })
        );
      } else {
        dispatch(
          closeTabs({
            tabUids: [item.uid]
          })
        );
      }
    }).catch((error) => {
      console.error('Error deleting item', error);
      toast.error(error?.message || t('SIDEBAR.MODALS.DELETE_ERROR'));
    });
    onClose();
  };

  return (
    <StyledWrapper>
      <Modal
        size="md"
        title={t('SIDEBAR.MODALS.DELETE_ITEM_TITLE', { type: isFolder ? t('COMMON.FOLDER') : t('COMMON.REQUEST') })}
        confirmText={t('COMMON.DELETE')}
        confirmButtonColor="danger"
        handleConfirm={onConfirm}
        handleCancel={onClose}
        dataTestId="delete-collection-item-modal"
      >
        <Trans
          i18nKey="SIDEBAR.MODALS.DELETE_ITEM_CONFIRM"
          values={{ name: item.name }}
          components={{ medium: <span className="font-medium" /> }}
        />
      </Modal>
    </StyledWrapper>
  );
};

export default DeleteCollectionItem;
