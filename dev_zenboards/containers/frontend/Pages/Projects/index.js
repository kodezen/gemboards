import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, IconButton, Text } from '@chakra-ui/react';
import FormInner from './FormInner/FormInner';
import ReactFormikModal from '@ZComponents/Modal/ReactFormikModal';
import { useDispatch, useSelector } from 'react-redux';
import { getInitialValues } from './helper';
import { createProject, deleteProject, getProjects } from '@ZRedux/slices/projectSlice/projectSlice';
import ZBMenu from '@ZComponents/Chakra/ZBMenu';
import { createBoard, getAllBoards } from '@ZRedux/slices/BoardSlice/BoardSlice';
import { current_user_id, initialColumnData } from '@ZUtils/helper';
import { createColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import { addMemberToBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';
import { createFolder, getFolders } from '@ZRedux/slices/folderSlice/folderSlice';

// icons
import { GoPlus, GoChevronDown, GoChevronRight } from 'react-icons/go';
import ProjectMenus from './ProjectMenus';

const CreateProject = () => {
	const projects = useSelector(state => state.projects);
	const folders = useSelector(state => state.folders);
	const boards = useSelector(state => state.boards);
	const [openFolders, setOpenFolders] = useState([]);
	const [openProjects, setOpenProjects] = useState([]);
	const [openModal, setOpenModal] = useState(false);
	const [id, setId] = useState(null);

	const dispatch = useDispatch();

	const onRequestClose = () => {
		setId(null);
		setOpenModal(false);
	};

	useEffect(() => {
		dispatch(getProjects());
		dispatch(getFolders());
		dispatch(getAllBoards());
	}, []);

	const onSubmitHandler = (values, action) => {
		if (!values?.id) {
			dispatch(createProject(values))
				.then(({ payload: projectPayload }) => {
					const initialFolderData = {
						id: 0,
						project_id: projectPayload.id,
						parent_id: projectPayload.id,
						folder_title: 'Folder 1',
						folder_slug: 'folder-1',
						is_private: false
					};
					return dispatch(createFolder(initialFolderData))
						.then(({ payload: folderPayload }) => ({ projectPayload, folderPayload }));
				})
				.then(({ projectPayload, folderPayload }) => {
					const initialBoardData = {
						id: 0,
						board_title: 'List',
						board_slug: 'list',
						board_type: 'kanaban',
						description: '',
						owner_id: current_user_id,
						project_id: projectPayload.id,
						folder_id: folderPayload.id,
						board_assignee: [],
						member_count: 0,
					};
					return dispatch(createBoard(initialBoardData));
				})
				.then(async ({ payload: boardPayload }) => {
					const columns = initialColumnData();
					return await Promise.all(
						columns.map(col =>
							dispatch(createColumn({ ...col, board_id: boardPayload.board_id }))
						)
					).then(() => boardPayload);
				})
				.then((response) => {
					return dispatch(addMemberToBoard({ board_id: response.board_id, user_id: +current_user_id }));
				})
				.finally(() => {
					action.setSubmitting(false);
					onRequestClose();
				});
			return;
		}

		// update project if id exists
		dispatch(createProject(values))
			.finally(() => {
				action.setSubmitting(false);
				onRequestClose();
			});
	};

	return (
		<Box>
			<ProjectMenus
				setId={setId}
				setOpenModal={setOpenModal}
			/>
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
