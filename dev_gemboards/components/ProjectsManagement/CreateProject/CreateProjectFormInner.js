import React, { useEffect, useState } from 'react';
import { Text, Flex, Input, Textarea, Button, Tag, Avatar, AvatarGroup, Span, Box, Tabs, Image, Grid, IconButton, Skeleton } from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import ItemBackground from '@GemBoardsComponents/ItemBackground/ItemBackground';
import { generateSlug, plugin_root_url } from '@GemBoardsUtils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { getAllUsers } from '@GemBoardsRedux/slices/settingSlice/settingSlice';
import { reactRenderIcon } from '@GemBoardsComponents/IconPicker/helper';
import { MdOutlineSettings, MdClose, MdImage, MdGradient } from 'react-icons/md';
import { FiUpload } from 'react-icons/fi';
import GemBoardsTooltip from '@GemBoardsComponents/GemBoardsTooltip';
import AddMemberToProjectDrawer from './AddMemberToProjectDrawer';
import { getProjectMembers } from '@GemBoardsRedux/slices/projectSlice/projectSlice';
import { commonInput } from '../../../../assets/scss/chakra';
import EmptyState from './EmptyState';
import GemBoardCustomTabs from '@GemBoardsComponents/GemBoardCustomTabs';

const gradients = [
	'linear-gradient(180deg, #56CCF2 0%, #2F80ED 100%)',
	'linear-gradient(180deg, #F7FF00 0%, #DB36A4 100%)',
	'linear-gradient(180deg, #E1EEC3 0%, #F05053 100%)',
	'linear-gradient(180deg, #FEAC5E 0%, #C779D0 50%, #4BC0C8 100%)',
	'linear-gradient(180deg, #5433FF 0%, #20BDFF 50%, #4BC0C8 100%)',
	'linear-gradient(180deg, #8364E8 0%, #D397FA 67.13%)',
	'linear-gradient(180deg, #F40752 0%, #F9AB8F 67.13%)',
	'linear-gradient(180deg, #6FE3E1 0%, #5257E5 100%)',
	'linear-gradient(180deg, #26C5F3 0%, #B429F9 100%)',
];

const solids = [
	'#3D1D86',
	'#124B68',
	'#1A7569',
	'#8B1852',
	'#C0EAFF',
	'#CAC0FF',
	'#FFD9C0',
	'#C0D5FF',
	'#EAECF0',
];

// will remove after getting images from designer
const images = [
	plugin_root_url + "/assets/images/project/bg1.png",
	plugin_root_url + "/assets/images/project/bg2.png",
	plugin_root_url + "/assets/images/project/bg3.png",
	plugin_root_url + "/assets/images/project/bg4.png",
	plugin_root_url + "/assets/images/project/bg5.png",
	plugin_root_url + "/assets/images/project/bg6.png",
	plugin_root_url + "/assets/images/project/bg7.png",
	plugin_root_url + "/assets/images/project/bg8.png",
	plugin_root_url + "/assets/images/project/bg9.png",
];

const CreateProjectFormInner = ({ setDrawerOpen, drawerOpen }) => {
	const { values, setFieldValue } = useFormikContext();
	const dispatch = useDispatch();
	const users = useSelector(state => state.settings.users);
	const { projectMembers } = useSelector(state => state.projects);
	const [totalWPUsers, setTotalWPUsers] = useState([]);
	const [filteredUsers, setFilteredUsers] = useState(users.length > 0 ? users.map((user) => ({
		id: user?.user_id,
		name: user?.name,
		avatar: user?.avatar_url,
		email: user?.email || `user${user?.id}@example.com`
	})) : []);
	const [search, setSearch] = useState("");
	const [searchSelectedMembers, setSearchSelectedMembers] = useState("");
	const [addRole, setAddRole] = useState('member');
	const [showBackgroundPicker, setShowBackgroundPicker] = useState(false);
	const [backgroundTab, setBackgroundTab] = useState('gradient');

	const roleSelect = [
		{ label: __('Admin', 'gemboards'), value: 'admin' },
		{ label: __('Member', 'gemboards'), value: 'member' },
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
		);
	};

	useEffect(() => {
		if (values.background && values.background_type && showBackgroundPicker) {
			if (values.background_type === 'gradient') {
				setBackgroundTab('gradient');
			} else if (values.background_type === 'image') {
				setBackgroundTab('image');
			}
		}
	}, [values.id]);

	useEffect(() => {
		if (values.id) {
			const currentProjectMember = projectMembers[`${values?.id}`];
			if (currentProjectMember) {
				const selectedMember = (!!values?.id && !!currentProjectMember?.length) && currentProjectMember?.map(m => {
					return {
						id: m?.user_id,
						name: m?.user?.username,
						role: m?.role,
						avatar: m?.user?.avatar,
					};
				});

				setFieldValue('selectedMembers', selectedMember);
			} else {
				dispatch(getProjectMembers(values.id)).then(({ payload: { members } }) => {
					const selectedMember = !!members.length && members.map(m => {
						return {
							id: m?.user_id,
							name: m?.user?.username,
							role: m?.role,
							avatar: m?.user?.avatar,
						};
					});
					setFieldValue('selectedMembers', selectedMember);
				});
			}
		}
	}, [values.id]);

	const displayedMembers = !!values?.selectedMembers.length && values?.selectedMembers?.filter(member =>
		member?.name?.toLowerCase()?.includes(searchSelectedMembers?.toLowerCase())
	);

	const handleAddMember = (user) => {
		const currentMembers = values.selectedMembers || [];
		if (!currentMembers.find(m => m.id === user?.id)) {
			setFieldValue('selectedMembers', [...currentMembers, { ...user, role: addRole }]);
			setSearch("");
			setAddRole('member');
		}
	};

	const handleRemoveMember = (userId) => {
		const currentMembers = values.selectedMembers || [];
		setFieldValue('selectedMembers', currentMembers.filter(m => m.id !== userId));
	};

	const handleAddMemberToProject = () => {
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

	const handleGradientSelect = (gradient) => {
		setFieldValue('background', gradient);
		setFieldValue('background_type', 'gradient');
	};

	const handleImageSelect = (imageUrl) => {
		setFieldValue('background', imageUrl);
		setFieldValue('background_type', 'image');
	};

	const handleImageUpload = (event) => {
		const file = event.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setFieldValue('background', reader.result);
				setFieldValue('background_type', 'image');
			};
			reader.readAsDataURL(file);
		}
	};

	const removeBackground = () => {
		setFieldValue('background', '');
		setFieldValue('background_type', '');
	};

	const tabs = [
		{
			label: __('Gradient', 'zencommunity'),
			value: 'gradient',
			content: (

				<Grid templateColumns="repeat(3, 1fr)" gap="8px">
					{gradients.map((gradient, idx) => (
						<Box
							key={idx}
							width="100%"
							height="40px"
							borderRadius="4px"
							background={gradient}
							cursor="pointer"
							border={values.background === gradient ? '3px solid var(--gemboards-primary-color)' : '1px solid var(--gemboards-border-color)'}
							_hover={{ transform: 'scale(1.05)' }}
							transition="all 0.2s"
							onClick={() => handleGradientSelect(gradient)}
						/>
					))}
				</Grid>
			),
		},
		{
			label: __('Solid', 'zencommunity'),
			value: 'solid',
			content: (

				<Grid templateColumns="repeat(3, 1fr)" gap="8px">
					{solids.map((gradient, idx) => (
						<Box
							key={idx}
							width="100%"
							height="40px"
							borderRadius="4px"
							background={gradient}
							cursor="pointer"
							border={values.background === gradient ? '3px solid var(--gemboards-primary-color)' : '1px solid var(--gemboards-border-color)'}
							_hover={{ transform: 'scale(1.05)' }}
							transition="all 0.2s"
							onClick={() => handleGradientSelect(gradient)}
						/>
					))}
				</Grid>
			),
		},
	];

	return (
		<Flex flexDirection="column" gap="24px">
			<Flex direction="column" gap="6px" width="100%">
				<Text fontSize="14px" fontWeight="500">
					{__('Color & name ', 'gemboards')}
					<Span color="red">*</Span>
				</Text>

				<Flex gap="12px" alignItems="center">
					<Box
						border='1px solid var(--gemboards-border-color)'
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
						placeholder={__('Ex. Dev Team', 'gemboards')}
						size="sm"
						fontSize="14px"
						color="var(--gemboards-text-color)"
						{...commonInput}
						borderRadius="4px"
						_placeholder={{ color: "#738496" }}
						onBlur={(e) => setFieldValue('slug', generateSlug(e.target.value))}
					/>
				</Flex>
			</Flex>

			<Flex direction="column" gap="6px" width="100%">
				<Flex alignItems="center" justifyContent="space-between">
					<Text fontSize="14px" fontWeight="500">
						{__('Background', 'gemboards')}
					</Text>
					{values.background && (
						<Button size="xs" variant="ghost" onClick={removeBackground}>
							<MdClose /> {__('Remove', 'gemboards')}
						</Button>
					)}
				</Flex>

				{values.background_type === 'gradient' ? (
					<Box
						width="100%"
						height="120px"
						borderRadius="4px"
						overflow="hidden"
						position="relative"
						cursor="pointer"
						onClick={() => setShowBackgroundPicker(!showBackgroundPicker)}
						background={values.background_type === 'gradient' ? values.background : 'transparent'}
					>
						<EmptyState />

						<Flex
							position="absolute"
							top="0"
							left="0"
							right="0"
							bottom="0"
							alignItems="center"
							justifyContent="center"
							bg="blackAlpha.400"
							opacity="0"
							_hover={{ opacity: 1 }}
							transition="opacity 0.2s"
						>
							<Text color="white" fontSize="14px" fontWeight="500">
								{__('Change Background', 'gemboards')}
							</Text>
						</Flex>
					</Box>
				) : (
					<Box
						width="100%"
						height="120px"
						borderRadius="4px"
						overflow="hidden"
						position="relative"
						cursor="pointer"
						onClick={() => setShowBackgroundPicker(!showBackgroundPicker)}
						background={values.background_type === 'gradient' ? values.background : 'transparent'}
					>
						{values.background_type !== 'gradient' && values.background && (
							<Image
								src={values.background}
								width="100%"
								height="100%"
								objectFit="cover"
								alt="Project background"
								position="absolute"
								top="0"
								left="0"
								zIndex="0"
							/>
						)}

						<EmptyState />

						<Flex
							position="absolute"
							top="0"
							left="0"
							right="0"
							bottom="0"
							alignItems="center"
							justifyContent="center"
							bg="blackAlpha.400"
							opacity="0"
							zIndex="2"
							_hover={{ opacity: 1 }}
							transition="opacity 0.2s"
						>
							<Text color="white" fontSize="14px" fontWeight="500">
								{__('Change Background', 'gemboards')}
							</Text>
						</Flex>
					</Box>
				)}

				<Box
					border="1px solid var(--gemboards-border-color)"
					borderRadius="4px"
					padding="0 16px 16px 16px"
					bg="var(--gemboards-bg-color)"
				>
					<Tabs.Root value={backgroundTab} onValueChange={(e) => setBackgroundTab(e.value)} variant="unstyled">
						<Tabs.List borderBottom="1px solid var(--gemboards-border-color)" width="100%">
							<Tabs.Trigger
								value="gradient"
								color="var(--gemboards-font-color)"
								_selected={{
									borderBottom: "2px solid var(--gemboards-primary-color)",
									color: "var(--gemboards-primary-color)",
								}}
							>
								<MdGradient /> {__('Colors', 'gemboards')}
							</Tabs.Trigger>
							<Tabs.Trigger
								value="image"
								color="var(--gemboards-font-color)"
								_selected={{
									borderBottom: "2px solid var(--gemboards-primary-color)",
									color: "var(--gemboards-primary-color)",
								}}
							>
								<MdImage /> {__('Images', 'gemboards')}
							</Tabs.Trigger>
							<Tabs.Trigger
								value="upload"
								color="var(--gemboards-font-color)"
								_selected={{
									borderBottom: "2px solid var(--gemboards-primary-color)",
									color: "var(--gemboards-primary-color)",
								}}
							>
								<FiUpload /> {__('Upload', 'gemboards')}
							</Tabs.Trigger>
						</Tabs.List>

						<Tabs.Content value="gradient" mt="0" p="0">
							<GemBoardCustomTabs
								tabs={tabs}
								defaultTab="gradient"
								contentPadding="0"
							/>
						</Tabs.Content>

						<Tabs.Content value="image" mt="0">
							<Grid templateColumns="repeat(3, 1fr)" gap="8px">
								{images.map((imgUrl, idx) => (
									<Box
										key={idx}
										width="100%"
										height="80px"
										borderRadius="4px"
										overflow="hidden"
										cursor="pointer"
										border={values.background === imgUrl ? '3px solid var(--gemboards-primary-color)' : '1px solid var(--gemboards-border-color)'}
										_hover={{ transform: 'scale(1.05)' }}
										transition="all 0.2s"
										onClick={() => handleImageSelect(imgUrl)}
									>
										<Image
											src={imgUrl}
											width="100%"
											height="100%"
											objectFit="cover"
											alt={`Background ${idx}`}
										/>
									</Box>
								))}
							</Grid>
						</Tabs.Content>

						<Tabs.Content value="upload" mt="0">
							<Flex direction="column" alignItems="center" gap="12px">
								<Input
									type="file"
									accept="image/*"
									onChange={handleImageUpload}
									display="none"
									id="background-upload"
								/>
								<Button
									as="label"
									htmlFor="background-upload"
									variant="outline"
									width="100%"
									height="100px"
									cursor="pointer"
								>
									<Flex direction="column" alignItems="center" gap="8px">
										<FiUpload size={24} />
										<Text fontSize="14px">{__('Upload Image from PC', 'gemboards')}</Text>
									</Flex>
								</Button>
							</Flex>
						</Tabs.Content>
					</Tabs.Root>
				</Box>
			</Flex>

			<Flex direction="column" gap="6px" width="100%">
				<Flex alignItems="center" gap="6px">
					<Text fontSize="14px" fontWeight="500">
						{__('Description', 'gemboards')}
					</Text>
					<Tag.Root>
						<Tag.Label>{__('optional', 'gemboards')}</Tag.Label>
					</Tag.Root>
				</Flex>

				<Field
					as={Textarea}
					placeholder={__('Add description...', 'gemboards')}
					height="126px"
					borderRadius="4px"
					{...commonInput}
					name="description"
				/>
			</Flex>

			<Flex gap="16px" direction="column">
				<Flex gap="6px" width="100%" alignItems="center" justifyContent="space-between">
					<Text fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--gemboards-font-black)">
						{__('Manage permission', 'gemboards')}
					</Text>
					<GemBoardsTooltip
						content={(values?.id || values?.id !== 0) ? __('Add new member', 'gemboards') : __('Please create the project first, to add member', 'gemboards')}
						suffix='disable'
						showDelay={0}
						delay={0}
					>
						<Button size="sm" variant="outline" onClick={() => setDrawerOpen(true)} disabled={values?.id === 0}>
							<MdOutlineSettings /> {__('Manage', 'gemboards')}
						</Button>
					</GemBoardsTooltip>
				</Flex>

				{(values?.id || values?.id !== 0) && (
					<Flex gap="6px" width="100%">
						<Flex direction="column" width="100%">
							<Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-black)">
								{__('Share only with', 'gemboards')}
							</Text>
							<Text fontSize="12px" fontWeight="400" lineHeight="16px" color="var(--gemboards-font-color)">
								{__('Only you and invited members have access', 'gemboards')}
							</Text>
						</Flex>

						<Flex alignItems="center" gap="8px">
							{values.selectedMembers?.length > 0 && (
								<AvatarGroup gap="0" spaceX="-3" size="xs">
									{values.selectedMembers.slice(0, 3).map((member, idx) => (
										<Avatar.Root key={idx}>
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

// Might need in future. Load with unsplash images

// import React, { useEffect, useState } from 'react';
// import { Text, Flex, Input, Textarea, Button, Tag, Avatar, AvatarGroup, Span, Box, Tabs, Image, Grid, IconButton, Skeleton } from '@chakra-ui/react';
// import { Field, useFormikContext } from 'formik';
// import { __ } from '@wordpress/i18n';
// import ItemBackground from '@GemBoardsComponents/ItemBackground/ItemBackground';
// import { generateSlug } from '@GemBoardsUtils/helper';
// import { useDispatch, useSelector } from 'react-redux';
// import { getAllUsers } from '@GemBoardsRedux/slices/settingSlice/settingSlice';
// import { reactRenderIcon } from '@GemBoardsComponents/IconPicker/helper';
// import { MdOutlineSettings, MdClose, MdImage, MdGradient } from 'react-icons/md';
// import { FiUpload } from 'react-icons/fi';
// import GemBoardsTooltip from '@GemBoardsComponents/GemBoardsTooltip';
// import AddMemberToProjectDrawer from './AddMemberToProjectDrawer';
// import { getProjectMembers } from '@GemBoardsRedux/slices/projectSlice/projectSlice';
// import { commonInput } from '../../../../assets/scss/chakra';
// import EmptyState from './EmptyState';

// // const UNSPLASH_ACCESS_KEY = 'G7uOEsKz1vhQnhxPIdBiyLmze4yXolt3CCZNTH6sLvE';

// const DEFAULT_GRADIENTS = [
// 	'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
// 	'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
// 	'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
// 	'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
// 	'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
// 	'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
// 	'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
// 	'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
// 	'rgb(0, 121, 191)',
// 	'rgb(210, 144, 52)',
// 	'rgb(81, 152, 57)',
// 	'rgb(176, 70, 50)',
// 	'rgb(137, 96, 158)',
// 	'rgb(205, 90, 145)',
// 	'rgb(75, 191, 107)',
// 	'rgb(0, 174, 204)',
// 	'rgb(131, 140, 145)',
// ];

// // will remove after getting images from designer
// const STATIC_IMAGES = [
// 	'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80',
// 	'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=400&q=80',
// 	'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=400&q=80',
// 	'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80',
// 	'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
// 	'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=400&q=80',
// 	'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=400&q=80',
// 	'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=400&q=80',
// 	'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=400&q=80',
// ];

// const CreateProjectFormInner = ({ setDrawerOpen, drawerOpen }) => {
// 	const { values, setFieldValue } = useFormikContext();
// 	const dispatch = useDispatch();
// 	const users = useSelector(state => state.settings.users);
// 	const { projectMembers } = useSelector(state => state.projects);
// 	const [totalWPUsers, setTotalWPUsers] = useState([]);
// 	const [filteredUsers, setFilteredUsers] = useState(users.length > 0 ? users.map((user) => ({
// 		id: user?.user_id,
// 		name: user?.name,
// 		avatar: user?.avatar_url,
// 		email: user?.email || `user${user?.id}@example.com`
// 	})) : []);
// 	const [search, setSearch] = useState("");
// 	const [searchSelectedMembers, setSearchSelectedMembers] = useState("");
// 	const [addRole, setAddRole] = useState('member');

// 	// const [unsplashImages, setUnsplashImages] = useState([]);
// 	// const [unsplashPage, setUnsplashPage] = useState(1);
// 	// const [loadingImages, setLoadingImages] = useState(false);
// 	const [showBackgroundPicker, setShowBackgroundPicker] = useState(false);
// 	const [backgroundTab, setBackgroundTab] = useState('gradient');

// 	const roleSelect = [
// 		{ label: __('Admin', 'gemboards'), value: 'admin' },
// 		{ label: __('Member', 'gemboards'), value: 'member' },
// 	];

// 	const fetchUsers = async (keyword) => {
// 		const { payload: { users } } = await dispatch(getAllUsers({ search: keyword }));

// 		setFilteredUsers(
// 			users?.map((user) => ({
// 				id: user?.id,
// 				name: user?.name,
// 				avatar: user?.avatar_url,
// 				email: user?.email || `user${user?.id}@example.com`
// 			}))
// 		);
// 	};

// 	// const fetchUnsplashImages = async (page = 1) => {
// 	//  setLoadingImages(true);
// 	//  try {
// 	//      const response = await fetch(
// 	//          `https://api.unsplash.com/photos?page=${page}&per_page=9&orientation=landscape`,
// 	//          {
// 	//              headers: {
// 	//                  Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`
// 	//              }
// 	//          }
// 	//      );
// 	//      const data = await response.json();
// 	//      setUnsplashImages(prev => page === 1 ? data : [...prev, ...data]);
// 	//  } catch (error) {
// 	//      console.error('Error fetching Unsplash images:', error);
// 	//  } finally {
// 	//      setLoadingImages(false);
// 	//  }
// 	// };

// 	useEffect(() => {
// 		// Set the appropriate tab based on the background type when editing (only on initial load)
// 		if (values.background && values.background_type && showBackgroundPicker) {
// 			if (values.background_type === 'gradient') {
// 				setBackgroundTab('gradient');
// 			} else if (values.background_type === 'image') {
// 				setBackgroundTab('image');
// 			}
// 		}
// 		// if (showBackgroundPicker && backgroundTab === 'image' && unsplashImages.length === 0) {
// 		//  fetchUnsplashImages(1);
// 		// }
// 	}, [values.id]); // Only run when project id changes (on load/edit)

// 	useEffect(() => {
// 		if (values.id) {
// 			const currentProjectMember = projectMembers[`${values?.id}`];
// 			if (currentProjectMember) {
// 				const selectedMember = (!!values?.id && !!currentProjectMember?.length) && currentProjectMember?.map(m => {
// 					return {
// 						id: m?.user_id,
// 						name: m?.user?.username,
// 						role: m?.role,
// 						avatar: m?.user?.avatar,
// 					};
// 				});

// 				setFieldValue('selectedMembers', selectedMember);
// 			} else {
// 				dispatch(getProjectMembers(values.id)).then(({ payload: { members } }) => {
// 					const selectedMember = !!members.length && members.map(m => {
// 						return {
// 							id: m?.user_id,
// 							name: m?.user?.username,
// 							role: m?.role,
// 							avatar: m?.user?.avatar,
// 						};
// 					});
// 					setFieldValue('selectedMembers', selectedMember);
// 				});
// 			}
// 		}
// 	}, [values.id]);

// 	const displayedMembers = !!values?.selectedMembers.length && values?.selectedMembers?.filter(member =>
// 		member?.name?.toLowerCase()?.includes(searchSelectedMembers?.toLowerCase())
// 	);

// 	const handleAddMember = (user) => {
// 		const currentMembers = values.selectedMembers || [];
// 		if (!currentMembers.find(m => m.id === user?.id)) {
// 			setFieldValue('selectedMembers', [...currentMembers, { ...user, role: addRole }]);
// 			setSearch("");
// 			setAddRole('member');
// 		}
// 	};

// 	const handleRemoveMember = (userId) => {
// 		const currentMembers = values.selectedMembers || [];
// 		setFieldValue('selectedMembers', currentMembers.filter(m => m.id !== userId));
// 	};

// 	const handleAddMemberToProject = () => {
// 		setSearch("");
// 		setAddRole('member');
// 	};

// 	const handleRoleChange = (userId, newRole) => {
// 		const currentMembers = values.selectedMembers || [];
// 		const updatedMembers = currentMembers.map(member =>
// 			member.id === userId ? { ...member, role: newRole } : member
// 		);
// 		setFieldValue('selectedMembers', updatedMembers);
// 	};

// 	const handleGradientSelect = (gradient) => {
// 		setFieldValue('background', gradient);
// 		setFieldValue('background_type', 'gradient');
// 	};

// 	const handleImageSelect = (imageUrl) => {
// 		setFieldValue('background', imageUrl);
// 		setFieldValue('background_type', 'image');
// 	};

// 	const handleImageUpload = (event) => {
// 		const file = event.target.files[0];
// 		if (file) {
// 			const reader = new FileReader();
// 			reader.onloadend = () => {
// 				setFieldValue('background', reader.result);
// 				setFieldValue('background_type', 'image');
// 			};
// 			reader.readAsDataURL(file);
// 		}
// 	};

// 	// const handleLoadMoreImages = () => {
// 	//  const nextPage = unsplashPage + 1;
// 	//  setUnsplashPage(nextPage);
// 	//  fetchUnsplashImages(nextPage);
// 	// };

// 	const removeBackground = () => {
// 		setFieldValue('background', '');
// 		setFieldValue('background_type', '');
// 	};
// 	console.log({ values });
// 	return (
// 		<Flex flexDirection="column" gap="24px">
// 			<Flex direction="column" gap="6px" width="100%">
// 				<Text fontSize="14px" fontWeight="500">
// 					{__('Color & name ', 'gemboards')}
// 					<Span color="red">*</Span>
// 				</Text>

// 				<Flex gap="12px" alignItems="center">
// 					<Box
// 						border='1px solid var(--gemboards-border-color)'
// 						borderRadius="4px"
// 						padding="5px"
// 					>
// 						<ItemBackground
// 							defaultIcon={reactRenderIcon(values?.icon)}
// 							defaultColor={values?.color}
// 							onColorChange={(color) => setFieldValue('color', color)}
// 							onIconChange={(icon) => setFieldValue('icon', icon)}
// 						/>
// 					</Box>
// 					<Field
// 						name="title"
// 						as={Input}
// 						placeholder={__('Ex. Dev Team', 'gemboards')}
// 						size="sm"
// 						fontSize="14px"
// 						color="var(--gemboards-text-color)"
// 						{...commonInput}
// 						borderRadius="4px"
// 						_placeholder={{ color: "#738496" }}
// 						onBlur={(e) => setFieldValue('slug', generateSlug(e.target.value))}
// 					/>
// 				</Flex>
// 			</Flex>

// 			<Flex direction="column" gap="6px" width="100%">
// 				<Flex alignItems="center" justifyContent="space-between">
// 					<Text fontSize="14px" fontWeight="500">
// 						{__('Background', 'gemboards')}
// 					</Text>
// 					{values.background && (
// 						<Button size="xs" variant="ghost" onClick={removeBackground}>
// 							<MdClose /> {__('Remove', 'gemboards')}
// 						</Button>
// 					)}
// 				</Flex>

// 				{values.background_type === 'gradient' ? (
// 					<Box
// 						width="100%"
// 						height="120px"
// 						borderRadius="4px"
// 						overflow="hidden"
// 						position="relative"
// 						cursor="pointer"
// 						onClick={() => setShowBackgroundPicker(!showBackgroundPicker)}
// 						background={values.background_type === 'gradient' ? values.background : 'transparent'}
// 					>
// 						<EmptyState />

// 						<Flex
// 							position="absolute"
// 							top="0"
// 							left="0"
// 							right="0"
// 							bottom="0"
// 							alignItems="center"
// 							justifyContent="center"
// 							bg="blackAlpha.400"
// 							opacity="0"
// 							_hover={{ opacity: 1 }}
// 							transition="opacity 0.2s"
// 						>
// 							<Text color="white" fontSize="14px" fontWeight="500">
// 								{__('Change Background', 'gemboards')}
// 							</Text>
// 						</Flex>
// 					</Box>
// 				) : (
// 					<Box
// 						width="100%"
// 						height="120px"
// 						borderRadius="4px"
// 						overflow="hidden"
// 						position="relative"
// 						cursor="pointer"
// 						onClick={() => setShowBackgroundPicker(!showBackgroundPicker)}
// 						background={values.background_type === 'gradient' ? values.background : 'transparent'}
// 					>
// 						{values.background_type !== 'gradient' && values.background && (
// 							<Image
// 								src={values.background}
// 								width="100%"
// 								height="100%"
// 								objectFit="cover"
// 								alt="Project background"
// 								position="absolute"
// 								top="0"
// 								left="0"
// 								zIndex="0"
// 							/>
// 						)}

// 						<EmptyState />

// 						<Flex
// 							position="absolute"
// 							top="0"
// 							left="0"
// 							right="0"
// 							bottom="0"
// 							alignItems="center"
// 							justifyContent="center"
// 							bg="blackAlpha.400"
// 							opacity="0"
// 							zIndex="2"
// 							_hover={{ opacity: 1 }}
// 							transition="opacity 0.2s"
// 						>
// 							<Text color="white" fontSize="14px" fontWeight="500">
// 								{__('Change Background', 'gemboards')}
// 							</Text>
// 						</Flex>
// 					</Box>
// 				)}

// 				<Box
// 					border="1px solid var(--gemboards-border-color)"
// 					borderRadius="4px"
// 					padding="0 16px 16px 16px"
// 					bg="var(--gemboards-bg-color)"
// 				>
// 					<Tabs.Root value={backgroundTab} onValueChange={(e) => setBackgroundTab(e.value)}>
// 						<Tabs.List>
// 							<Tabs.Trigger value="gradient">
// 								<MdGradient /> {__('Gradient', 'gemboards')}
// 							</Tabs.Trigger>
// 							<Tabs.Trigger value="image">
// 								<MdImage /> {__('Images', 'gemboards')}
// 							</Tabs.Trigger>
// 							<Tabs.Trigger value="upload">
// 								<FiUpload /> {__('Upload', 'gemboards')}
// 							</Tabs.Trigger>
// 						</Tabs.List>

// 						<Tabs.Content value="gradient" mt="0">
// 							<Grid templateColumns="repeat(6, 1fr)" gap="8px">
// 								{DEFAULT_GRADIENTS.map((gradient, idx) => (
// 									<Box
// 										key={idx}
// 										width="64px"
// 										height="40px"
// 										borderRadius="4px"
// 										background={gradient}
// 										cursor="pointer"
// 										border={values.background === gradient ? '3px solid var(--gemboards-primary-color)' : '1px solid var(--gemboards-border-color)'}
// 										_hover={{ transform: 'scale(1.05)' }}
// 										transition="all 0.2s"
// 										onClick={() => handleGradientSelect(gradient)}
// 									/>
// 								))}
// 							</Grid>
// 						</Tabs.Content>

// 						<Tabs.Content value="image" mt="0">
// 							<Grid templateColumns="repeat(3, 1fr)" gap="8px" mt="12px">
// 								{/* STATIC IMAGES ADDED HERE */}
// 								{STATIC_IMAGES.map((imgUrl, idx) => (
// 									<Box
// 										key={idx}
// 										width="100%"
// 										height="80px"
// 										borderRadius="4px"
// 										overflow="hidden"
// 										cursor="pointer"
// 										border={values.background === imgUrl ? '3px solid var(--gemboards-primary-color)' : '1px solid var(--gemboards-border-color)'}
// 										_hover={{ transform: 'scale(1.05)' }}
// 										transition="all 0.2s"
// 										onClick={() => handleImageSelect(imgUrl)}
// 									>
// 										<Image
// 											src={imgUrl}
// 											width="100%"
// 											height="100%"
// 											objectFit="cover"
// 											alt={`Background ${idx}`}
// 										/>
// 									</Box>
// 								))}

// 								{/* {unsplashImages.map((image) => (
// 										<Box
// 											key={image.id}
// 											width="100%"
// 											height="80px"
// 											borderRadius="4px"
// 											overflow="hidden"
// 											cursor="pointer"
// 											border={values.background === image.urls.regular ? '3px solid var(--gemboards-primary-color)' : '1px solid var(--gemboards-border-color)'}
// 											_hover={{ transform: 'scale(1.05)' }}
// 											transition="all 0.2s"
// 											onClick={() => handleImageSelect(image.urls.regular)}
// 										>
// 											<Image
// 												src={image.urls.small}
// 												width="100%"
// 												height="100%"
// 												objectFit="cover"
// 												alt={image.alt_description || 'Background'}
// 											/>
// 										</Box>
// 									))} */}
// 							</Grid>
// 							{/* {!loadingImages && (
// 										<Button
// 											width="100%"
// 											variant="outline"
// 											size="sm"
// 											mt="12px"
// 											onClick={handleLoadMoreImages}
// 										>
// 											{__('View More', 'gemboards')}
// 										</Button>
// 									)}
// 									{loadingImages && (
// 										<Text textAlign="center" mt="12px" fontSize="14px" color="var(--gemboards-font-color)">
// 											{__('Loading...', 'gemboards')}
// 										</Text>
// 									)} */}
// 						</Tabs.Content>

// 						<Tabs.Content value="upload" mt="0">
// 							<Flex direction="column" alignItems="center" gap="12px" mt="12px">
// 								<Input
// 									type="file"
// 									accept="image/*"
// 									onChange={handleImageUpload}
// 									display="none"
// 									id="background-upload"
// 								/>
// 								<Button
// 									as="label"
// 									htmlFor="background-upload"
// 									variant="outline"
// 									width="100%"
// 									height="100px"
// 									cursor="pointer"
// 								>
// 									<Flex direction="column" alignItems="center" gap="8px">
// 										<FiUpload size={24} />
// 										<Text fontSize="14px">{__('Upload Image from PC', 'gemboards')}</Text>
// 									</Flex>
// 								</Button>
// 							</Flex>
// 						</Tabs.Content>
// 					</Tabs.Root>
// 				</Box>
// 			</Flex>

// 			<Flex direction="column" gap="6px" width="100%">
// 				<Flex alignItems="center" gap="6px">
// 					<Text fontSize="14px" fontWeight="500">
// 						{__('Description', 'gemboards')}
// 					</Text>
// 					<Tag.Root>
// 						<Tag.Label>{__('optional', 'gemboards')}</Tag.Label>
// 					</Tag.Root>
// 				</Flex>

// 				<Field
// 					as={Textarea}
// 					placeholder={__('Add description...', 'gemboards')}
// 					height="126px"
// 					borderRadius="4px"
// 					{...commonInput}
// 					name="description"
// 				/>
// 			</Flex>

// 			<Flex gap="16px" direction="column">
// 				<Flex gap="6px" width="100%" alignItems="center" justifyContent="space-between">
// 					<Text fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--gemboards-font-black)">
// 						{__('Manage permission', 'gemboards')}
// 					</Text>
// 					<GemBoardsTooltip
// 						content={(values?.id || values?.id !== 0) ? __('Add new member', 'gemboards') : __('Please create the project first, to add member', 'gemboards')}
// 						suffix='disable'
// 						showDelay={0}
// 						delay={0}
// 					>
// 						<Button size="sm" variant="outline" onClick={() => setDrawerOpen(true)} disabled={values?.id === 0}>
// 							<MdOutlineSettings /> {__('Manage', 'gemboards')}
// 						</Button>
// 					</GemBoardsTooltip>
// 				</Flex>

// 				{(values?.id || values?.id !== 0) && (
// 					<Flex gap="6px" width="100%">
// 						<Flex direction="column" width="100%">
// 							<Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-black)">
// 								{__('Share only with', 'gemboards')}
// 							</Text>
// 							<Text fontSize="12px" fontWeight="400" lineHeight="16px" color="var(--gemboards-font-color)">
// 								{__('Only you and invited members have access', 'gemboards')}
// 							</Text>
// 						</Flex>

// 						<Flex alignItems="center" gap="8px">
// 							{values.selectedMembers?.length > 0 && (
// 								<AvatarGroup gap="0" spaceX="-3" size="xs">
// 									{values.selectedMembers.slice(0, 3).map((member, idx) => (
// 										<Avatar.Root key={idx}>
// 											<Avatar.Fallback name={member.name} />
// 											<Avatar.Image src={member.avatar} />
// 										</Avatar.Root>
// 									))}
// 									{values?.selectedMembers.length > 3 && (
// 										<Avatar.Root>
// 											<Avatar.Fallback>+{values?.selectedMembers.length - 3}</Avatar.Fallback>
// 										</Avatar.Root>
// 									)}
// 								</AvatarGroup>
// 							)}
// 						</Flex>
// 					</Flex>
// 				)}
// 			</Flex>

// 			<AddMemberToProjectDrawer
// 				drawerOpen={drawerOpen}
// 				setDrawerOpen={setDrawerOpen}
// 				search={search}
// 				setSearch={setSearch}
// 				filteredUsers={filteredUsers}
// 				displayedMembers={displayedMembers}
// 				handleAddMemberToProject={handleAddMemberToProject}
// 				roleSelect={roleSelect}
// 				searchSelectedMembers={searchSelectedMembers}
// 				setSearchSelectedMembers={setSearchSelectedMembers}
// 				setTotalWPUsers={setTotalWPUsers}
// 				addRole={addRole}
// 				setAddRole={setAddRole}
// 				handleRemoveMember={handleRemoveMember}
// 				handleAddMember={handleAddMember}
// 				handleRoleChange={handleRoleChange}
// 				fetchUsers={fetchUsers}
// 			/>
// 		</Flex>
// 	);
// };

// export default CreateProjectFormInner;
