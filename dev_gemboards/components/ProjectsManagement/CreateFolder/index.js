import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import ZBChakraModal from '@GemBoardsComponents/Modal/ZBChakraModal';
import CreateFolderFromInner from './CreateFolderFromInner';
import { useDispatch, useSelector } from 'react-redux';
import { createFolder, getFolder } from '@GemBoardsRedux/slices/projectSlice/folderActions';
import { showNotification } from '@GemBoardsRedux/slices/notificationSlice/notificationSlice';
import { fetchMenus, updateMenuFolder } from '@GemBoardsRedux/slices/menuSlice/menuSlice';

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
        message: __('Folder title is required', 'gemboards'),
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

  const folderCreateLabel = id ? __('Update Folder', 'gemboards') : __('Create Folder', 'gemboards');

  const submitFolderLabel = id ? __('Update', 'gemboards') : __('Create', 'gemboards');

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
			disableContent={__('Folder title is required', 'gemboards')}
      suffix="folder"
    >
      <CreateFolderFromInner />
    </ZBChakraModal>
  );
};

export default CreateFolder;
