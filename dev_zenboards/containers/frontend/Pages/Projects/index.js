import { Button, Box ,Flex, IconButton ,Text} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import React from 'react';
import { useState } from 'react';
import FormInner from './FormInner';
import { AiOutlinePlus } from 'react-icons/ai';
import ReactFormikModal from '@ZComponents/Modal/ReactFormikModal';
import { GoPlus } from 'react-icons/go';

const CreateProject = () => {
	const [ openModal, setOpenModal ] = useState( false );

	const onRequestClose = () => {
		setOpenModal( false );
	};

	const onSubmitHandler = ( values, action ) => {
		console.log(values)

		  setTimeout(() => {
    action.setSubmitting(false);
  }, 500);
	};

	return (
		<Box >
<Flex justify="space-between" align="center" mt={4}>
							<Text fontSize="xs" fontWeight="medium" color="gray.500" ml='25px' letterSpacing="wider">
									{__('PROJECT' ,'zenboards')}
							</Text>
							<IconButton
								aria-label="Add Project"
								variant="ghost"
								size="sm"   
								color="gray.700"
							>
							 <GoPlus
									onClick={ () => setOpenModal( true ) }/>   
							</IconButton>
						</Flex>

			<ReactFormikModal
				title={ __( 'Create Project', 'zenboards' ) }
				isOpen={ openModal }
				onRequestClose={ onRequestClose }
				submitButtonLabel={ __( 'Create', 'zenboards' ) }
				suffix="projects"
				size="small"
				formik={ {
					enableReinitialize: true,
					initialValues: {},
					onSubmit: onSubmitHandler,
				} }
			>
				<FormInner />
			</ReactFormikModal>
		</Box>
	);
};

export default CreateProject;
