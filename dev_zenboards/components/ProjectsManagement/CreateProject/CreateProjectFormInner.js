import React, { useEffect, useState } from 'react';
import {
	Text, Flex, Input, Textarea, Drawer, Button, Portal, CloseButton, Tag, Icon, Avatar, AvatarGroup, InputGroup, IconButton, Box
} from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import CustomSwitch from '@ZBComponents/CustomSwitch';
import ZenTopBar from '@ZBComponents/ZenTopBar';
import ItemBackground from '@ZBComponents/ItemBackground/ItemBackground';
import { generateSlug, makeRequest } from '@ZBUtils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { getAllWpUsers } from '@ZBRedux/slices/BoardSlice/BoardSlice';
import { getAllUsers } from '@ZBRedux/slices/settingSlice/settingSlice';
import Select from 'react-select';
import { showNotification } from "@ZBRedux/slices/notificationSlice/notificationSlice";
import { GoPlus } from 'react-icons/go';
import { CiSearch } from 'react-icons/ci';
import { IoClose } from 'react-icons/io5';
import { reactRenderIcon } from '@ZBComponents/IconPicker/helper';
import { MdOutlineSettings } from 'react-icons/md';
import ZenBoardsTooltip from '@ZBComponents/ZenBoardsTooltip';

const ROLE_OPTIONS = [
	{ label: __('Admin', 'zenboards'), value: 'admin' },
	{ label: __('Member', 'zenboards'), value: 'member' },
];

const roleSelectStyles = {
	container: (base) => ({ ...base, width: 250 }),
	control: (base) => ({
		...base,
		minHeight: 36,
		height: 36,
		borderColor: '#CBD1D7',
		boxShadow: 'none',
		':hover': { borderColor: '#CBD1D7' },
		borderRadius: 6,
	}),
	valueContainer: (base) => ({ ...base, padding: '2px 8px' }),
	indicatorsContainer: (base) => ({ ...base, height: 36 }),
	indicatorSeparator: () => ({ display: 'none' }),
	menu: (base) => ({ ...base, zIndex: 10 }),
	option: (base, state) => ({
		...base,
		fontSize: 14,
		backgroundColor: state.isFocused ? '#F1F5F9' : '#fff',
		color: '#111827',
	}),
};

const CreateProjectFormInner = ({ setDrawerOpen, drawerOpen }) => {
	const { values, setFieldValue } = useFormikContext();
	const dispatch = useDispatch();
	const [totalWPUsers, setTotalWPUsers] = useState([]);
	const [filteredUsers, setFilteredUsers] = useState([]);
	const [search, setSearch] = useState("");
	const [searchSelectedMembers, setSearchSelectedMembers] = useState("");
	const [loading, setLoading] = useState(false);
	const [addRole, setAddRole] = useState('');

	const users = useSelector(state => state.settings.users);

	useEffect(() => {
		dispatch(getAllUsers())
	}, [])

	// Load all WordPress users
	useEffect(() => {
		const loadData = () => {
			setLoading(true);
			dispatch(getAllWpUsers()).then(({ payload }) => {
				const formattedUsers = payload.map((user) => ({
					id: user.id,
					name: user.name,
					avatar: user.avatar_urls['96'],
					email: user.email || `user${user.id}@example.com`
				}));
				setTotalWPUsers(formattedUsers);
				setLoading(false);
			});
		};
		loadData();
	}, []);

	// Filter users for adding (exclude already selected)
	useEffect(() => {
		if (search) {
			const filtered = users.filter(member => {
				const name = `${member.first_name} ${member.last_name}`
				return name.toLowerCase().includes(searchSelectedMembers.toLowerCase())
			})
			setFilteredUsers(filtered);
		} else {
			setFilteredUsers([]);
		}
	}, [search]);

	// Filter selected members for display
	const displayedMembers = (values.selectedMembers || []).filter(member =>
		member.name.toLowerCase().includes(searchSelectedMembers.toLowerCase())
	);

	const handleAddMember = (user) => {
		if (!addRole) {
			dispatch(
				showNotification({
					message: __('Please select role.', 'zenboards'),
					isShow: true,
					type: 'error',
				})
			);
			return;
		}

		const currentMembers = values.selectedMembers || [];
		if (!currentMembers.find(m => m.id === user.id)) {
			setFieldValue('selectedMembers', [...currentMembers, { ...user, role: addRole }]);
			setSearch("");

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
		if (!addRole) {
			dispatch(
				showNotification({
					message: __('Please select role.', 'zenboards'),
					isShow: true,
					type: 'error',
				})
			);
			return;
		}

		makeRequest('add_project_member', {
			user_id: payload.id,
			id: values?.id,
			role: addRole,
		});

		dispatch(
			showNotification({
				message: __('Member added successfully.', 'zenboards'),
				isShow: true,
				type: 'success',
			})
		);
	};

	return (
		<Flex flexDirection="column" gap="24px">
			<Flex direction="column" gap="6px" width="100%">
				<Text fontSize="14px" fontWeight="500">
					{__('Color & name', 'zenboards')}
				</Text>

				<Flex gap="12px" alignItems="center">
					<ItemBackground
						defaultIcon={reactRenderIcon(values?.icon)}
						defaultColor={values?.color}
						onColorChange={(color) => setFieldValue('color', color)}
						onIconChange={(icon) => setFieldValue('icon', icon)}
					/>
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
					<ZenBoardsTooltip content={(values?.id || values?.id !== 0) ? __('Add new member', 'zenboards') : __('Please create the project first, to add member', 'zenboards')} variant='black'>
						<Button size="sm" variant="outline" onClick={() => setDrawerOpen(true)} disabled={values?.id === 0}>
							<MdOutlineSettings /> {__('Manage', 'zenboards')}
						</Button>
					</ZenBoardsTooltip>
				</Flex>

				<Flex gap="6px" width="100%">
					<Flex direction="column" gap="6px" width="100%">
						<Text fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)">
							{__('Share only with', 'zenboards')}
						</Text>
						<Text fontSize="14px" fontWeight="400" lineHeight="20px" color="#738496">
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
									{values.selectedMembers.length > 3 && (
										<Avatar.Root>
											<Avatar.Fallback>+{values.selectedMembers.length - 3}</Avatar.Fallback>
										</Avatar.Root>
									)}
								</AvatarGroup>
							)}
						</Flex>
					)}
				</Flex>
			</Flex>

			{/* add member drawer */}
			<Drawer.Root
				open={drawerOpen}
				onOpenChange={() => setDrawerOpen(!drawerOpen)}
				size="md"
			>
				<Portal>
					<Drawer.Backdrop bg="rgba(41, 42, 46, 0.28)" />
					<Drawer.Positioner style={{ zIndex: 9999 }}>
						<Drawer.Content>
							<Drawer.Header borderBottom="1px solid var(--zenboards-border-color)">
								<Text
									fontSize="sm"
									fontWeight="semibold"
									lineHeight="28px"
								>
									{__('Project members', 'zenboards')}
								</Text>
							</Drawer.Header>

							<Drawer.Body>
								<Flex flexDirection="column" gap="16px" width="100%">
									{/* Add Members Section */}
									<Flex flexDirection="column" gap="8px">
										<Text fontWeight="500" fontSize="14px">
											{__('Add Members', 'zenboards')}
										</Text>
										<Text fontSize="12px" color="#738496">
											{__('Search among the users of this WordPress site.', 'zenboards')}
										</Text>

										<Flex gap={"10px"}>
											<InputGroup startElement={<CiSearch />}>
												<Input
													placeholder={__('Type name to search...', 'zenboards')}
													value={search}
													onChange={(e) => setSearch(e.target.value)}
													size="sm"
												/>
											</InputGroup>
											<Select
												value={ROLE_OPTIONS.find(opt => opt.value === addRole)}
												placeholder={__('Select Role', 'zenboards')}
												options={ROLE_OPTIONS}
												styles={roleSelectStyles}
												isSearchable={false}
												onChange={(opt) => setAddRole(opt.value)}
											/>
										</Flex>

										{/* Search Results Dropdown */}
										{search && filteredUsers.length > 0 && (
											<Flex
												flexDirection="column"
												maxHeight="200px"
												overflowY="auto"
												borderWidth="1px"
												borderRadius="md"
												bg="white"
											>
												{filteredUsers.map((user) => (
													<Flex
														key={user.id}
														align="center"
														justify="space-between"
														p={2}
														cursor="pointer"
														_hover={{ bg: 'gray.50' }}
														onClick={() => handleAddMember(user)}
													>
														<Flex align="center" gap={2}>
															<Avatar.Root size="sm">
																<Avatar.Fallback name={user.name} />
																<Avatar.Image src={user.avatar} />
															</Avatar.Root>
															<Box>
																<Text fontSize="sm" fontWeight="500">{user.name}</Text>
																<Text fontSize="xs" color="gray.500">{user.email}</Text>
															</Box>
														</Flex>
														<Button size="xs" colorScheme="blue"
															onClick={() => handleAddMemberToProject(user)}
														>
															{__('Add', 'zenboards')}
														</Button>
													</Flex>
												))}
											</Flex>
										)}

										{search && filteredUsers.length === 0 && (
											<Text fontSize="sm" color="gray.500" textAlign="center" py={2}>
												{__('No users found', 'zenboards')}
											</Text>
										)}
									</Flex>

									{/* Selected Members Section */}
									{(values.selectedMembers || []).length > 0 && (
										<Flex flexDirection="column" gap="8px">
											<Flex justifyContent="space-between" alignItems="center">
												<Text fontWeight="500" fontSize="14px">
													{__('Selected Members', 'zenboards')} ({(values.selectedMembers || []).length})
												</Text>
												<InputGroup startElement={<CiSearch />} width="50%">
													<Input
														placeholder={__('Search members', 'zenboards')}
														value={searchSelectedMembers}
														onChange={(e) => setSearchSelectedMembers(e.target.value)}
														size="sm"
													/>
												</InputGroup>
											</Flex>

											<Flex flexDirection="column" gap="8px" maxHeight="400px" overflowY="auto">
												{displayedMembers.map((member) => (
													<Flex
														key={member.id}
														align="center"
														justify="space-between"
														p={3}
														borderWidth="1px"
														borderRadius="md"
														bg="white"
													>
														<Flex align="center" gap={3}>
															<Avatar.Root>
																<Avatar.Fallback name={member.name} />
																<Avatar.Image src={member.avatar} />
															</Avatar.Root>
															<Box>
																<Text fontWeight="500" fontSize="sm">{member.name}</Text>
																<Text fontSize="xs" color="gray.500">
																	{member.email}
																</Text>
															</Box>
														</Flex>
														<IconButton
															size="sm"
															variant="ghost"
															colorScheme="red"
															onClick={() => handleRemoveMember(member.id)}
														>
															<IoClose />
														</IconButton>
													</Flex>
												))}
											</Flex>
										</Flex>
									)}

									{(values.selectedMembers || []).length === 0 && (
										<Flex
											justifyContent="center"
											alignItems="center"
											py={8}
											borderWidth="1px"
											borderRadius="md"
											borderStyle="dashed"
										>
											<Text fontSize="sm" color="gray.500">
												{__('No members added yet. Search above to add members.', 'zenboards')}
											</Text>
										</Flex>
									)}
								</Flex>
							</Drawer.Body>

							<Drawer.CloseTrigger asChild>
								<CloseButton size="sm" />
							</Drawer.CloseTrigger>
						</Drawer.Content>
					</Drawer.Positioner>
				</Portal>
			</Drawer.Root>
		</Flex>
	);
};

export default CreateProjectFormInner;
