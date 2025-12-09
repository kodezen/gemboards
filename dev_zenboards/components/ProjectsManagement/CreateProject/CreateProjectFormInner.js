import React, { useEffect, useState } from 'react';
import { Text, Flex, Input, Textarea, Button, Tag, Avatar, AvatarGroup, Span, Box, } from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import ItemBackground from '@ZBComponents/ItemBackground/ItemBackground';
import { generateSlug, makeRequest } from '@ZBUtils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { getAllUsers } from '@ZBRedux/slices/settingSlice/settingSlice';
import { showNotification } from "@ZBRedux/slices/notificationSlice/notificationSlice";
import { reactRenderIcon } from '@ZBComponents/IconPicker/helper';
import { MdOutlineSettings } from 'react-icons/md';
import ZenBoardsTooltip from '@ZBComponents/ZenBoardsTooltip';
import AddMemberToProjectDrawer from './AddMemberToProjectDrawer';
import { getProjectMembers } from '@ZBRedux/slices/projectSlice/projectSlice';

const CreateProjectFormInner = ({ setDrawerOpen, drawerOpen }) => {
	const { values, setFieldValue } = useFormikContext();
	const dispatch = useDispatch();
	const users = useSelector(state => state.settings.users)
	const { projectMembers } = useSelector(state => state.projects)
	const [totalWPUsers, setTotalWPUsers] = useState([]);
	const [filteredUsers, setFilteredUsers] = useState(users.length > 0 ? users.map((user) => ({
		id: user?.user_id,
		name: user?.name,
		avatar: user?.avatar_url,
		email: user?.email || `user${user?.id}@example.com`
	})) : []);
	const [search, setSearch] = useState("");
	const [searchSelectedMembers, setSearchSelectedMembers] = useState("");
	const [loading, setLoading] = useState(false);
	const [addRole, setAddRole] = useState('member');

	const roleSelect = [
		{ label: __('Admin', 'zenboards'), value: 'admin' },
		{ label: __('Member', 'zenboards'), value: 'member' },
	];

	const fetchUsers = async (keyword) => {
		const { payload: { users } } = await dispatch(getAllUsers({ search: keyword }));

		setFilteredUsers(
			users?.map((user) => ({
				id: user?.id,
				name: user?.name,
				avatar: user?.avatar_url,
				email: user?.email || `user${user?.id}@example.com`
			}))
		)
	}

	// Load all WordPress users
	// useEffect(() => {
	// 	const loadData = () => {
	// 		setLoading(true);
	// 		dispatch(getAllUsers()).then(({ payload }) => {
	// 			const formattedUsers = payload.users?.map((user) => ({
	// 				id: user?.id,
	// 				name: user?.name,
	// 				avatar: user?.avatar_url,
	// 				email: user?.email || `user${user?.id}@example.com`
	// 			}));
	// 			setTotalWPUsers(formattedUsers);
	// 			setLoading(false);
	// 		});
	// 	};
	// 	if(!users?.length) {
	// 		loadData();
	// 	}
	// }, []);

	// Filter users for adding (exclude already selected)
	// useEffect(() => {
	// 	if (search) {
	// 		const selectedMemberIds = (values.selectedMembers || []).map(m => m.id);
	// 		const filtered = totalWPUsers.filter(user => {
	// 			if (selectedMemberIds.includes(user?.id)) return false;
	// 			const searchLower = search.toLowerCase();
	// 			return (
	// 				user?.name.toLowerCase().includes(searchLower) ||
	// 				user?.email.toLowerCase().includes(searchLower)
	// 			);
	// 		});
	// 		setFilteredUsers(filtered);
	// 	} else {
	// 		setFilteredUsers([]);
	// 	}
	// }, [search, totalWPUsers, values.selectedMembers]);

	useEffect(() => {
		if (values.id) {
			if (projectMembers[values?.id]) {
				const selectedMember = projectMembers[values?.id]?.map(m => {
					return {
						id: m?.user_id,
						name: m?.user?.username,
						role: m?.role,
						avatar: m?.user?.avatar,
					}
				});

				setFieldValue('selectedMembers', selectedMember);
			} else {
				dispatch(getProjectMembers(values.id)).then(({ payload: { members } }) => {
					const selectedMember = members.map(m => {
						return {
							id: m?.user_id,
							name: m?.user?.username,
							role: m?.role,
							avatar: m?.user?.avatar,
						}
					});
					setFieldValue('selectedMembers', selectedMember);
				});
			}
		}
	}, [values.id])

	// Filter selected members for display
	const displayedMembers = (values.selectedMembers || []).filter(member =>
		member.name.toLowerCase().includes(searchSelectedMembers.toLowerCase())
	);

	const handleAddMember = (user) => {
		const currentMembers = values.selectedMembers || [];
		if (!currentMembers.find(m => m.id === user?.id)) {
			setFieldValue('selectedMembers', [...currentMembers, { ...user, role: addRole }]);
			setSearch("");
			setAddRole('member');

			dispatch(
				showNotification({
					message: __('Member added successfully.', 'zenboards'),
					isShow: true,
					type: 'success',
				})
			);
		}
	};

	const handleRemoveMember = (userId) => {
		const currentMembers = values.selectedMembers || [];
		setFieldValue('selectedMembers', currentMembers.filter(m => m.id !== userId));
	};

	const handleAddMemberToProject = (payload) => {
		// dispatch(addProjectMember({
		// 	user_id: payload.id,
		// 	id: values?.id,
		// 	role: addRole,
		// 	addedUserData: payload
		// }))

		// dispatch(
		// 	showNotification({
		// 		message: __('Member added successfully.', 'zenboards'),
		// 		isShow: true,
		// 		type: 'success',
		// 	})
		// );

		setSearch("");
		setAddRole('member');
	};

	const handleRoleChange = (userId, newRole) => {
		const currentMembers = values.selectedMembers || [];
		const updatedMembers = currentMembers.map(member =>
			member.id === userId ? { ...member, role: newRole } : member
		);
		setFieldValue('selectedMembers', updatedMembers);
	};

	return (
		<Flex flexDirection="column" gap="24px">
			<Flex direction="column" gap="6px" width="100%">
				<Text fontSize="14px" fontWeight="500">
					{__('Color & name ', 'zenboards')}
					<Span color="red">*</Span>
				</Text>

				<Flex gap="12px" alignItems="center">
					<Box
						border='1px solid var(--zenboards-border-color)'
						borderRadius="4px"
						padding="5px"
					>
						<ItemBackground
							defaultIcon={reactRenderIcon(values?.icon)}
							defaultColor={values?.color}
							onColorChange={(color) => setFieldValue('color', color)}
							onIconChange={(icon) => setFieldValue('icon', icon)}
						/>
					</Box>
					<Field
						name="title"
						as={Input}
						placeholder={__('Ex. Hello project', 'zenboards')}
						size="sm"
						fontSize="14px"
						color="var(--zenboards-text-color)"
						border="1px solid #E0E4E8"
						borderRadius="4px"
						_placeholder={{ color: "#738496" }}
						onBlur={(e) => setFieldValue('slug', generateSlug(e.target.value))}
					/>
				</Flex>
			</Flex>

			<Flex direction="column" gap="6px" width="100%">
				<Flex alignItems="center" gap="6px">
					<Text fontSize="14px" fontWeight="500">
						{__('Description', 'zenboards')}
					</Text>
					<Tag.Root>
						<Tag.Label>{__('optional', 'zenboards')}</Tag.Label>
					</Tag.Root>
				</Flex>

				<Field
					as={Textarea}
					placeholder={__('Add description...', 'zenboards')}
					height="126px"
					borderRadius=" 4px"
					border=" 1px solid #E4E4E7"
					name="description"
				/>
			</Flex>

			{/* <ZenTopBar
				title={__('Make Private', 'zenboards')}
				titleSize="14px"
				titleWeight="500"
				subtitle={__('Only you and invited members have access', 'zenboards')}
				subtitleSize="12px"
				subtitleWeight="normal"
				padding="0"
				borderBottomWidth="0"
				marginBottom="0"
				rightContent={
					<Field name="isPrivate">
						{({ field }) => (
							<CustomSwitch
								{...field}
								value={field.value}
								onChange={(e) =>
									setFieldValue(
										'isPrivate',
										e.target.checked
									)
								}
								name="isPrivate"
							/>
						)}
					</Field>
				}
			/> */}

			<Flex gap="16px" direction="column">
				<Flex gap="6px" width="100%" alignItems="center" justifyContent="space-between">
					<Text fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)">
						{__('Manage permission', 'zenboards')}
					</Text>
					<ZenBoardsTooltip
						content={(values?.id || values?.id !== 0) ? __('Add new member', 'zenboards') : __('Please create the project first, to add member', 'zenboards')}
						suffix='disable'
						showDelay={0}
						delay={0}
					>
						<Button size="sm" variant="outline" onClick={() => setDrawerOpen(true)} disabled={values?.id === 0}>
							<MdOutlineSettings /> {__('Manage', 'zenboards')}
						</Button>
					</ZenBoardsTooltip>
				</Flex>

				{(values?.id || values?.id !== 0) && (
					<Flex gap="6px" width="100%">
						<Flex direction="column" width="100%">
							<Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">
								{__('Share only with', 'zenboards')}
							</Text>
							<Text fontSize="12px" fontWeight="400" lineHeight="16px" color="var(--zenboards-font-color)">
								{__('Only you and invited members have access', 'zenboards')}
							</Text>
						</Flex>

						{(values?.id || values?.id !== 0) && (
							<Flex alignItems="center" gap="8px">
								{values.selectedMembers?.length > 0 && (
									<AvatarGroup gap="0" spaceX="-3" size="xs">
										{values.selectedMembers.slice(0, 3).map((member) => (
											<Avatar.Root key={member.id}>
												<Avatar.Fallback name={member.name} />
												<Avatar.Image src={member.avatar} />
											</Avatar.Root>
										))}
										{values?.selectedMembers.length > 3 && (
											<Avatar.Root>
												<Avatar.Fallback>+{values?.selectedMembers.length - 3}</Avatar.Fallback>
											</Avatar.Root>
										)}
									</AvatarGroup>
								)}
							</Flex>
						)}
					</Flex>
				)}
			</Flex>

			<AddMemberToProjectDrawer
				drawerOpen={drawerOpen}
				setDrawerOpen={setDrawerOpen}
				search={search}
				setSearch={setSearch}
				filteredUsers={filteredUsers}
				displayedMembers={displayedMembers}
				handleAddMemberToProject={handleAddMemberToProject}
				roleSelect={roleSelect}
				searchSelectedMembers={searchSelectedMembers}
				setSearchSelectedMembers={setSearchSelectedMembers}
				setTotalWPUsers={setTotalWPUsers}
				addRole={addRole}
				setAddRole={setAddRole}
				handleRemoveMember={handleRemoveMember}
				handleAddMember={handleAddMember}
				handleRoleChange={handleRoleChange}
				fetchUsers={fetchUsers}
			/>
		</Flex>
	);
};

export default CreateProjectFormInner;
