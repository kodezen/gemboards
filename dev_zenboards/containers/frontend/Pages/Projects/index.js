import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, IconButton, Text } from '@chakra-ui/react';
import FormInner from './FormInner/FormInner';
import ReactFormikModal from '@ZComponents/Modal/ReactFormikModal';
import { useDispatch, useSelector } from 'react-redux';
import { getInitialValues } from './helper';
import { createProject, deleteProject, getProjects } from '@ZRedux/slices/projectSlice/projectSlice';
import ZBMenu from '@ZComponents/Chakra/ZBMenu';
import { createBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';
import { current_user_id, initialColumnData } from '@ZUtils/helper';
import { createColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import { addMemberToBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';

// icons
import { GoPlus } from 'react-icons/go';
import { createFolder } from '@ZRedux/slices/folderSlice/folderSlice';

const CreateProject = () => {
	const projects = useSelector(state => state.projects);
	const [openModal, setOpenModal] = useState(false);
	const [id, setId] = useState(null);

	const dispatch = useDispatch();

	const onRequestClose = () => {
		setId(null);
		setOpenModal(false);
	};

	useEffect(() => {
		dispatch(getProjects());
	}, []);

	const onSubmitHandler = async (values, action) => {
		if (!values?.id) {
			dispatch(createProject(values))
				.then(({payload}) => {
					const initialFolderData = {
						id: 0,
						project_id: payload.id,
						parent_id: payload.id,
						folder_title: 'List',
						folder_slug: 'list',
						is_private: false
					}
					return	dispatch(createFolder(initialFolderData))
					.then(({payload : folderPayload})=>{
						const initialBoardData = {
							id: 0,
							board_title: 'List',
							board_slug: 'list',
							board_type: 'kanaban',
							description: '',
							owner_id: current_user_id,
							project_id: payload.id,
							folder_id: folderPayload.id,
							board_assignee: [],
							member_count: 0,
						}
						return dispatch(createBoard(initialBoardData))
					})
				})
				.then(async ({ payload }) => {
					const columns = initialColumnData();
					await Promise.all(columns.map(col =>
						dispatch(createColumn({ ...col, board_id: payload.board_id }))
					))
					return payload;
				})
				.then((response) => dispatch(addMemberToBoard({ board_id: response.board_id, user_id: + current_user_id })))
				.finally(() => {
					action.setSubmitting(false);
					onRequestClose()
				})
			return;
		}
		dispatch(createProject(values))
			.finally(() => {
				action.setSubmitting(false);
				onRequestClose()
			});
	};

	const handleDelete = (id) => {
		dispatch(deleteProject(id));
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
								size="xs"
								variant="plain"
								background={project.color}
								borderRadius="4px"
								fontWeight="500"
								fontSize="0.875rem"
								color='var(--zenboards-secondary-color)'
							>
								{__(project.icon, 'zenboards')}
							</IconButton>
							<Text fontSize="0.875rem" margin={0} tWeight="500">{project.title}</Text>
						</Flex>

						<Flex gap={2} alignItems={'center'}>
							<ZBMenu
								variant='ghost'
								items={[
									{
										label: __('Update', 'zenboards'),
										value: 'update',
										styles: {
											fontWeight: '600',
										},
										onClick: () => {
											setId(project.id)
											setOpenModal(true)
										}
									},
									{
										label: __('Delete', 'zenboards'),
										value: 'delete',
										styles: {
											color: 'fg.error',
											fontWeight: '600',
											_hover: {
												bg: 'bg.error',
												color: 'fg.error',
											},
										},
										onClick: () => handleDelete(project.id)
									},
								]}

							/>
							<IconButton
								aria-label="Add project"
								variant="ghost"
								size="xs"
								color="gray.700"
							>
								<GoPlus />
							</IconButton>
						</Flex>
					</Flex>
				))}

			</Flex>
			<ReactFormikModal
				title={__('Create Project', 'zenboards')}
				isOpen={openModal}
				onRequestClose={onRequestClose}
				submitButtonLabel={__(id ? 'Update' : 'Create', 'zenboards')}
				suffix="projects"
				size="small"
				formik={{
					enableReinitialize: true,
					initialValues: getInitialValues(id, projects.data),
					onSubmit: onSubmitHandler,
				}}
			>
				<FormInner />
			</ReactFormikModal>
		</Box>
	);
};

export default CreateProject;
