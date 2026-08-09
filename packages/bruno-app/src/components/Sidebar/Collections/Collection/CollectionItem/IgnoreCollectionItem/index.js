import React from 'react';
import { Trans, useTranslation } from 'react-i18next';
import Modal from 'components/Modal';
import { useSelector, useDispatch } from 'react-redux';
import { ignoreFolder, closeTabs } from 'providers/ReduxStore/slices/collections/actions';
import { recursivelyGetAllItemUids } from 'utils/collections';
import toast from 'react-hot-toast';

const IgnoreCollectionItem = ({ onClose, item, collectionUid }) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const collection = useSelector((state) => state.collections.collections?.find((c) => c.uid === collectionUid));
  const isYamlCollection = collection?.format === 'yml' || Boolean(collection?.brunoConfig?.opencollection);
  const configFileName = isYamlCollection ? 'opencollection.yml' : 'bruno.json';

  const onConfirm = () => {
    dispatch(ignoreFolder(item.uid, collectionUid))
      .then(() => {
        const tabUids = [...recursivelyGetAllItemUids(item.items), item.uid];
        dispatch(closeTabs({ tabUids }));
        toast.success(t('SIDEBAR.MODALS.IGNORE_SUCCESS'));
      })
      .catch((error) => {
        console.error('Error ignoring folder', error);
        toast.error(error?.message || t('SIDEBAR.MODALS.IGNORE_ERROR'));
      });
    onClose();
  };

  return (
    <Modal
      size="md"
      title={t('SIDEBAR.MODALS.IGNORE_TITLE')}
      confirmText={t('SIDEBAR.MODALS.IGNORE_CONFIRM_BUTTON')}
      handleConfirm={onConfirm}
      handleCancel={onClose}
    >
      <Trans
        i18nKey="SIDEBAR.MODALS.IGNORE_BODY"
        values={{
          name: item.name,
          collectionType: isYamlCollection
            ? t('SIDEBAR.MODALS.IGNORE_COLLECTION_TYPE_YAML')
            : t('SIDEBAR.MODALS.IGNORE_COLLECTION_TYPE_JSON'),
          configFileName
        }}
        components={{ medium: <span className="font-medium" /> }}
      />
    </Modal>
  );
};

export default IgnoreCollectionItem;
