import { __ } from '@wordpress/i18n';
import React from 'react';
import ReactFormikModal from '@ZComponents/Modal/ReactFormikModal';
import CreateFolderForminner from './CreateFolderForminner';
import { useDispatch } from 'react-redux';
import { createFolder } from '@ZRedux/slices/folderSlice/folderSlice';
import { showNotification } from '@ZRedux/slices/notificationSlice/notificationSlice';

const CreateFolder = ({ openModal, onRequestClose, project_id }) => {

  const dispatch = useDispatch();

  const onSubmitHandler = (values, action) => {
    if (!values?.folder_title) {
      dispatch(showNotification({
        message: __('Folder title is required', 'zenboards'),
        isShow: true,
        type: 'error'
      }));
      return;
    }
    dispatch(createFolder(values))
    .finally(() => {
      action.setSubmitting(false);
      onRequestClose();
    })
  };

  return (
    <ReactFormikModal
      title={__('Create Folder', 'zenboards')}
      isOpen={openModal}
      onRequestClose={onRequestClose}
      submitButtonLabel={__('Create', 'zenboards')}
      suffix="projects"
      size="small"
      formik={{
        enableReinitialize: true,
        initialValues: {
          id: 0,
          project_id,
          parent_id: 0,
          folder_title: '',
          folder_slug: '',
          is_private: false
        },
        onSubmit: onSubmitHandler,
      }}
    >
      <CreateFolderForminner />
    </ReactFormikModal>

  );
};

export default CreateFolder;
