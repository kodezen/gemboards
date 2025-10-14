import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import FormInner from './FormInner/FormInner';
import ReactFormikModal from '@ZComponents/Modal/ReactFormikModal';
import { useDispatch, useSelector } from 'react-redux';
import { getInitialValues } from './helper';
import { createProject, getProjects } from '@ZRedux/slices/projectSlice/projectSlice';
import { createBoard, getAllBoards } from '@ZRedux/slices/BoardSlice/BoardSlice';
import { current_user_id, initialColumnData } from '@ZUtils/helper';
import { createColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import { addMemberToBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';
import { createFolder, getFolders } from '@ZRedux/slices/projectSlice/folderActions';
import ProjectMenus from './ProjectMenus';

const CreateProject = ({ toggleOpen }) => {
	const projects = useSelector(state => state?.projects);
	const boards = useSelector(state => state?.boards);
	const [openModal, setOpenModal] = useState(false);
	const [drawerOpen, setDrawerOpen] = useState(false);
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

	const onSubmitHandler = async (values, action) => {
		try {
			if (!values?.id) {
				// 1. Create project
				const { payload: projectPayload } = await dispatch(createProject(values));

				// 2. Create initial folder
				const initialFolderData = {
					id: 0,
					project_id: projectPayload.id,
					parent_id: projectPayload.id,
					folder_title: 'Folder 1',
					folder_slug: 'folder-1',
					is_private: false
				};
				const { payload: folderPayload } = await dispatch(createFolder(initialFolderData));

				// 3. Create initial board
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
				const { payload: boardPayload } = await dispatch(createBoard(initialBoardData));

				// 4. Create default columns
				const columns = initialColumnData();
				await Promise.all(
					columns.map(col =>
						dispatch(createColumn({ ...col, board_id: boardPayload.board_id }))
					)
				);

				// 5. Add current user to board
				await dispatch(addMemberToBoard({ 
					board_id: boardPayload.board_id, 
					user_id: current_user_id 
				}));

				// 6. Add selected members to the board
				if (values.selectedMembers && values.selectedMembers.length > 0) {
					await Promise.all(
						values.selectedMembers.map(member =>
							dispatch(addMemberToBoard({
								board_id: boardPayload.board_id,
								user_id: member.id
							}))
						)
					);
				}
			} else {
				// Update project if id exists
				const projectBoard = boards.data?.find((b) => b.project_id === values.id);
				
				await dispatch(createProject(values));
				
				// Update board members if members changed
				if (projectBoard && values.selectedMembers) {
					const currentMemberIds = projectBoard.board_assignee?.map(m => m.id) || [];
					const newMemberIds = values.selectedMembers.map(m => m.id);
					
					// Add new members
					const membersToAdd = values.selectedMembers.filter(m => !currentMemberIds.includes(m.id));
					await Promise.all(
						membersToAdd.map(member =>
							dispatch(addMemberToBoard({
								board_id: projectBoard.board_id,
								user_id: member.id
							}))
						)
					);
					
					// Remove members (if you want to handle removal)
					// const membersToRemove = currentMemberIds.filter(id => !newMemberIds.includes(id));
					// await Promise.all(
					// 	membersToRemove.map(userId =>
					// 		dispatch(removeMemberFromBoard({
					// 			board_id: projectBoard.board_id,
					// 			user_id: userId
					// 		}))
					// 	)
					// );
				}
			}
		} catch (error) {
			console.error("Error in onSubmitHandler:", error);
		} finally {
			action.setSubmitting(false);
			onRequestClose();
		}
	};

	return (
		<>
			<ProjectMenus
				setId={setId}
				setOpenModal={setOpenModal}
				toggleOpen={toggleOpen}
			/>

			<ReactFormikModal
				title={__(id ? 'Update Project' : 'Create Project', 'zenboards')}
				isOpen={openModal}
				onRequestClose={onRequestClose}
				submitButtonLabel={__(id ? 'Update' : 'Create', 'zenboards')}
				suffix="create-projects"
				size="small"
				formik={{
					enableReinitialize: true,
					initialValues: getInitialValues(id, projects.data, boards.data),
					onSubmit: onSubmitHandler,
				}}
				style={{
					overlay: {
						background: drawerOpen ? 'transparent' : 'rgba(41, 42, 46, 0.28)',
						overflow: 'visible',
						display: 'flex',
						justifyContent: 'center',
						zIndex: 9999,
					},
					content: {
						inset: 'unset',
						padding: 0,
						border: 0,
						overflow: 'none',
						marginTop: '50px',
					},
				}}
			>
				<FormInner drawerOpen={drawerOpen} setDrawerOpen={setDrawerOpen} />
			</ReactFormikModal >
		</>
	);
};

export default CreateProject;
