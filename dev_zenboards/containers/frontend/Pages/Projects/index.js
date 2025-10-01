import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, IconButton, Text } from '@chakra-ui/react';
import FormInner from './FormInner/FormInner';
import ReactFormikModal from '@ZComponents/Modal/ReactFormikModal';
import { useDispatch, useSelector } from 'react-redux';
import { getInitialValues } from './helper';
import { createProject } from '@ZRedux/slices/projectSlice/projectSlice';

// icons
import { BsThreeDots } from "react-icons/bs";
import { GoPlus } from 'react-icons/go';

const CreateProject = () => {
	const projects = useSelector(state => state.projects);
	const [openModal, setOpenModal] = useState(false);

	const dispatch = useDispatch();

	const onRequestClose = () => {
		setOpenModal(false);
	};

	const onSubmitHandler = (values, action) => {
		dispatch(createProject(values))
			.finally(() => {
				// console.log( values );
				action.setSubmitting(false);
				onRequestClose()
			});
	};

	return (
		<Box>
			<Flex direction="column" gap={3} >
				<Flex justify="space-between" align="center" mt={4}>
					<Text
						fontSize="xs"
						fontWeight="medium"
						color="gray.500"
						ml="25px"
					>
						{__('PROJECT', 'zenboards')}
					</Text>
					<IconButton
						aria-label="Add project"
						variant="ghost"
						size="sm"
						color="gray.700"
						onClick={() => setOpenModal(true)}
					>
						<GoPlus />
					</IconButton>
				</Flex>

				{projects.data.map((project, index) => (
					<Flex alignItems={'center'} key={index} justifyContent={'space-between'} ml={2} padding={2}>
						<Flex gap={2} alignItems={'center'}>
							<IconButton
								size="sm"
								variant="plain"
								background={project.color}
								borderRadius="4px"
								fontWeight="500"
								fontSize="0.875rem"
								color='var(--zenboards-secondary-color)'
								padding="2px 6px"
							>
								{__(project.icon, 'zenboards')}
							</IconButton>
							<Text fontSize="0.875rem" margin={0}>{project.title}</Text>
						</Flex>

						<Flex gap={2} alignItems={'center'}>
							<BsThreeDots />
							<GoPlus />
						</Flex>
					</Flex>
				))}

			</Flex>
			<ReactFormikModal
				title={__('Create Project', 'zenboards')}
				isOpen={openModal}
				onRequestClose={onRequestClose}
				submitButtonLabel={__('Create', 'zenboards')}
				suffix="projects"
				size="small"
				formik={{
					enableReinitialize: true,
					initialValues: getInitialValues(null, projects),
					onSubmit: onSubmitHandler,
				}}
			>
				<FormInner />
			</ReactFormikModal>
		</Box>
	);
};

export default CreateProject;
