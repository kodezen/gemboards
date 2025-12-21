import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import ZBChakraModal from '@ZBComponents/Modal/ZBChakraModal';
import CreateFolderFromInner from './CreateFolderFromInner';
import { useDispatch, useSelector } from 'react-redux';
import { createFolder, getFolder } from '@ZBRedux/slices/projectSlice/folderActions';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import { fetchMenus, updateMenuFolder } from '@ZBRedux/slices/menuSlice/menuSlice';

const CreateFolder = ({ openModal, onRequestClose, project_id, id }) => {
  const { folders } = useSelector(state => state.projects);

  const dispatch = useDispatch();
  const foundFolder = !!folders.length && folders.find(item => Number(item?.id) === Number(id));
  
  useEffect(() => {
    if(id && !foundFolder) {
      dispatch(getFolder(id))
    }
  }, [id, foundFolder])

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
        if(values.id) {
          dispatch(updateMenuFolder(values))
        } else {
          dispatch(fetchMenus())
        }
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
  };

  const folderCreateLabel = id ? __('Update Folder', 'zenboards') : __('Create Folder', 'zenboards');

  const submitFolderLabel = id ? __('Update', 'zenboards') : __('Create', 'zenboards');

  return (
    <ZBChakraModal
      label={folderCreateLabel}
      open={openModal}
      onOpenChange={onRequestClose}
      formik={{
        enableReinitialize: true,
        initialValues: initialValues(id, folders),
        onSubmit: onSubmitHandler,
      }}
      submitButtonLabel={submitFolderLabel}
      disableSubmit={values => !values?.folder_title}
			disableContent={__('Folder title is required', 'zenboards')}
      suffix="folder"
    >
      <CreateFolderFromInner />
    </ZBChakraModal>
  );
};

export default CreateFolder;
