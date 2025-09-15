import { Box, Flex, IconButton, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import React from 'react';
import { useState } from 'react';
import ReactFormikModal from '@ZComponents/Modal/ReactFormikModal';
import { GoPlus } from 'react-icons/go';
import CreateMenu from './CreateMenu';
import CreateBoardFormInner from './CreateBoardFormInner';

const CreateBoard = () => {
  const [ openModal, setOpenModal ] = useState( false );

  const onRequestClose = () => {
    setOpenModal( false );
  };

  const onSubmitHandler = ( values, action ) => {
    console.log( values );
    action.setSubmitting( false );
  };

  return (
    <Box>
      <CreateMenu
      setOpenModal={setOpenModal}
      />
      <ReactFormikModal
        title={__( 'Create Board', 'zenboards' )}
        isOpen={ openModal }
        onRequestClose={ onRequestClose }
        submitButtonLabel={__( 'Create', 'zenboards' )}
        suffix="board"
        size="small"
        formik={ {
          enableReinitialize: true,
          initialValues: {},
          onSubmit: onSubmitHandler,
        }}
      >
       <CreateBoardFormInner/>
      </ReactFormikModal>
    </Box>
  );
};

export default CreateBoard;
