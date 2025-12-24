import { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import CreateProjectFormInner from './CreateProjectFormInner';
import ZBChakraModal from '@ZBComponents/Modal/ZBChakraModal';
import { useDispatch, useSelector } from 'react-redux';
import { getInitialValues } from '../helper';
import { addProjectMember, createProject, getProject } from '@ZBRedux/slices/projectSlice/projectSlice';
import { createBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';
import ProjectMenus from '../ProjectMenus';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import { fetchMenus, updateMenuProject } from '@ZBRedux/slices/menuSlice/menuSlice';
import { current_user_id } from '@ZBUtils/helper';

const CreateProject = ({ toggleOpen }) => {
	const projects = useSelector(state => state?.projects);
	const menu = useSelector(state => state?.menu?.data);
	const [openModal, setOpenModal] = useState(false);
	const [drawerOpen, setDrawerOpen] = useState(false);
	const [id, setId] = useState(null);
	const [loading, setLoading] = useState(false);

	const dispatch = useDispatch();

	useEffect(() => {
		if (id && !projects.data.find(item => Number(item.id) === Number(id))) {
			dispatch(getProject(id))
		}
	}, [id])

	const onRequestClose = () => {
		setId(null);
		setOpenModal(false);
	};

	const onSubmitHandler = async (values, actions) => {
		if (!values?.title || !values?.title.trim() === "") {
			dispatch(
				showNotification({
					message: __('Project name is required', 'zenboards'),
					isShow: true,
					type: 'error',
				})
			);
			return;
		}
		setLoading(true)
		actions.setSubmitting(true)
		try {
			if (!values?.id) {
				// 1. Create project
				await dispatch(createProject(values)).then(async ({ payload: projectPayload }) => {
					actions.setSubmitting(false);
					setId(projectPayload.id)
					actions.setValues(getInitialValues(projectPayload.id, [projectPayload], projects.projectMembers))

					// 2. Create initial board (directly under project, no folder)
					const initialBoardData = {
						id: 0,
						board_title: 'List',
						board_slug: 'list',
						board_type: 'kanban',
						description: '',
						owner_id: current_user_id,
						project_id: projectPayload?.id,
						folder_id: null,
						board_assignee: [],
						member_count: 0,
					};
					dispatch(createBoard(initialBoardData)).then(() => {
						dispatch(fetchMenus())
					});
				});
			} else {
				// Update project if id exists
				const { selectedMembers } = values;

				if (!!selectedMembers.length) {
					const prevMembers = projects.projectMembers[values.id];
					const notInPrev = selectedMembers.filter(
						(sel) => !prevMembers.some(prev => Number(prev.user_id) === Number(sel.id))
					);

					notInPrev.forEach(element => {
						dispatch(addProjectMember({
							user_id: element.id,
							id: values?.id,
							role: element.role,
							addedUserData: element
						}));
					});
				}

				await dispatch(createProject(values));
				dispatch(updateMenuProject(values))
				actions.setSubmitting(false);
				onRequestClose();

				// Update board members if members changed
				// if (projectBoard && values?.selectedMembers) {
				// const currentMemberIds = projectBoard?.board_assignee?.map(m => m.id) || [];
				// const newMemberIds = values.selectedMembers.map(m => m.id);

				// Add new members
				// const membersToAdd = values?.selectedMembers.filter(m => !currentMemberIds.includes(m.id));
				// await Promise.all(
				// 	membersToAdd.map(member =>
				// 		dispatch(addMemberToBoard({
				// 			board_id: projectBoard?.board_id,
				// 			user_id: member?.id
				// 		}))
				// 	)
				// );
				// }
			}
		} catch (error) {
			console.error("Error in onSubmitHandler:", error);
		} finally {
			actions.setSubmitting(false)
			setLoading(false)
		}
	};
	
	const backdrop = (drawerOpen && openModal) || (!drawerOpen && openModal);

	const projectCreateLabel = id ? __('Update Project', 'zenboards') : __('Create Project', 'zenboards');

	const submitProjectLabel = id ? __('Update', 'zenboards') : __('Create', 'zenboards');

	return (
		<>
			<ProjectMenus
				setId={setId}
				setOpenModal={setOpenModal}
				toggleOpen={toggleOpen}
				loading={loading}
				setLoading={setLoading}
			/>

			<ZBChakraModal
				label={projectCreateLabel}
				open={openModal}
				backdrop={backdrop}
				onOpenChange={onRequestClose}
				formik={{
					enableReinitialize: true,
					initialValues: getInitialValues(id, projects.data, projects.projectMembers),
					onSubmit: onSubmitHandler,
				}}
				submitButtonLabel={submitProjectLabel}
				disableSubmit={values => !values?.title}
				disableContent={__('Project name is required', 'zenboards')}
				suffix="create-projects"
			>
				<CreateProjectFormInner drawerOpen={drawerOpen} setDrawerOpen={setDrawerOpen} />
			</ZBChakraModal>
		</>
	);
};

export default CreateProject;

// await dispatch(createBoard(initialBoardData)).then(async ({ payload: boardPayload }) => {
// 3. Create default columns
// const columns = initialColumnData();
// await Promise.all(
// 	columns.map(col =>
// 		dispatch(createColumn({ ...col, board_id: boardPayload?.board_id }))
// 	)
// );

// 4. Add current user to board
// await dispatch(addMemberToBoard({
// 	board_id: boardPayload?.board_id,
// 	user_id: current_user_id
// }));

// 5. Add selected members to the board
// if (values?.selectedMembers && values?.selectedMembers.length > 0) {
// 	await Promise.all(
// 		values?.selectedMembers.map(member =>
// 			dispatch(addMemberToBoard({
// 				board_id: boardPayload?.board_id,
// 				user_id: member.id
// 			}))
// 		)
// 	);
// }
// });
