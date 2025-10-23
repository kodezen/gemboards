import { __ } from '@wordpress/i18n';
import React from 'react';
import ReactFormikModal from '@ZBComponents/Modal/ReactFormikModal';
import CreateFolderForminner from './CreateFolderForminner';
import { useDispatch, useSelector } from 'react-redux';
import { createFolder } from '@ZBRedux/slices/projectSlice/folderActions';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';

const CreateFolder = ({ openModal, onRequestClose, project_id, id }) => {
  const { folders } = useSelector(state => state.projects);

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

  const initialValues = (id = null, data = null) => {
    if (id && data) {
      data = data.find((item) => parseInt(item?.id) === parseInt(id));
      return {
        ...data,
        folder_title: data?.title,
      };
    }

    return {
      id: 0,
      project_id,
      parent_id: 0,
      folder_title: '',
      folder_slug: '',
      is_private: false
    }
  }

  return (
    <ReactFormikModal
      title={__(id ? 'Update Folder' : 'Create Folder', 'zenboards')}
      isOpen={openModal}
      onRequestClose={onRequestClose}
      submitButtonLabel={__(id ? 'Update' : 'Create', 'zenboards')}
      suffix="projects"
      size="small"
      formik={{
        enableReinitialize: true,
        initialValues: initialValues(id, folders),
        onSubmit: onSubmitHandler,
      }}
    >
      <CreateFolderForminner />
    </ReactFormikModal>

  );
};

export default CreateFolder;
