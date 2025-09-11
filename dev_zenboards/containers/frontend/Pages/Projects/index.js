import { Button, createListCollection, Box } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import React from 'react';
import { useState } from 'react';
import FormInner from './FormInner';
import { AiOutlinePlus } from 'react-icons/ai';
import ReactModal from '@ZComponents/Modal/ReactModal';

const CreateProject = () => {
	const [ openModal, setOpenModal ] = useState( false );

	const onRequestClose = () => {
		setOpenModal( false );
	};

	const onSubmitHandler = ( values, action ) => {};

	return (
		<Box>
			<Button
				variant="plain"
				onClick={ () => setOpenModal( true ) }
				color="gray.700"
			>
					{ __( 'Create' , 'zenboards' ) }
			 <AiOutlinePlus /> 
			</Button>


			<ReactModal
				title={ __( 'Create Project', 'zenboards' ) }
				isOpen={ openModal }
				onRequestClose={ onRequestClose }
				submitButtonLabel={ __( 'Add Project', 'zenboards' ) }
				suffix="projects"
				size="small"
				formik={ {
					enableReinitialize: true,
					initialValues: {},
					onSubmit: onSubmitHandler,
				} }
			>
				<FormInner />
			</ReactModal>
		</Box>
	);
};

export default CreateProject;
