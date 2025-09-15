import { __ } from '@wordpress/i18n';
import React from 'react';
import ReactFormikModal from '@ZComponents/Modal/ReactFormikModal';
import CreateFolderForminner from './CreateFolderForminner';

const CreateFolder = ({openModal, onRequestClose}) => {
  const onSubmitHandler = ( values, action ) => {
    console.log( values );
    action.setSubmitting( false );
  };

  return (
   
      <ReactFormikModal
        title={__( 'Create Folder', 'zenboards' )}
        isOpen={ openModal }
        onRequestClose={ onRequestClose }
        submitButtonLabel={__( 'Create', 'zenboards' )}
        suffix="projects"
        size="small"
        formik={ {
          enableReinitialize: true,
          initialValues: {},
          onSubmit: onSubmitHandler,
        }}
      >
        <CreateFolderForminner />
      </ReactFormikModal>

  );
};

export default CreateFolder;
