import { Button, Flex, Table, Text } from '@chakra-ui/react';
import React from 'react';
import {
	primaryBtn,
	settingsContent,
} from '../../../../../../assets/scss/chakra';
import ZenTopBar from '@ZBComponents/ZenTopBar';
import ZBLabel from '@ZBComponents/Chakra/Label/ZBLabel';
import { __ } from '@wordpress/i18n';
import CustomSwitch from '@ZBComponents/CustomSwitch';
import { useFormikContext } from 'formik';
import Checkbox from '@ZBComponents/Formik/Checkbox';


const Permission = () => {
	const { values, handleSubmit, dirty } = useFormikContext();
	const permissions = [
		{
			id: 1,
			label: __( 'Invite members', 'zenboards' ),
			desc: __( 'Allow creating new posts.', 'zenboards' ),
			guest: (
				<Checkbox
					name="permissions.invite_members.guest"
					defaultValue={values?.permissions?.invite_members.guest}
					suffix='justify-center'
				/>
			),
			member: (
				<Checkbox
					name="permissions.invite_members.member"
					defaultValue={values?.permissions?.invite_members.member}
					suffix='justify-center'
				/>
			),
	
			manager: (
				<Checkbox
					name="permissions.invite_members.manager"
					defaultValue={values?.permissions?.invite_members.manager}
					suffix='justify-center'
				/>
			),
			admin: (
				<Checkbox
					name="permissions.invite_members.admin"
					defaultValue={values?.permissions?.invite_members.admin}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 2,
			label: __( 'Manage users', 'zenboards' ),
			desc: __( 'Allow creating new posts..', 'zenboards' ),
			guest: (
				<Checkbox
					name="permissions.manage_users.guest"
					defaultValue={values?.permissions?.manage_users.guest}
					suffix='justify-center'
				/>
			),
			member: (
				<Checkbox
					name="permissions.manage_users.member"
					defaultValue={values?.permissions?.manage_users.member}
					suffix='justify-center'
				/>
			),
	
			manager: (
				<Checkbox
					name="permissions.manage_users.manager"
					defaultValue={values?.permissions?.manage_users.manager}
					suffix='justify-center'
				/>
			),
			admin: (
				<Checkbox
					name="permissions.manage_users.admin"
					defaultValue={values?.permissions?.manage_users.admin}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 3,
			label: __( 'Allow Comments', 'zenboards' ),
			desc: __( 'Permit replying to existing posts', 'zenboards' ),
			guest: (
				<Checkbox
					name="permissions.allow_comments.guest"
					defaultValue={values?.permissions?.allow_comments.guest}
					suffix='justify-center'
				/>
			),
			member: (
				<Checkbox
					name="permissions.allow_comments.member"
					defaultValue={values?.permissions?.allow_comments.member}
					suffix='justify-center'
				/>
			),
	
			manager: (
				<Checkbox
					name="permissions.allow_comments.manager"
					defaultValue={values?.permissions?.allow_comments.manager}
					suffix='justify-center'
				/>
			),
			admin: (
				<Checkbox
					name="permissions.allow_comments.admin"
					defaultValue={values?.permissions?.allow_comments.admin}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 4,
			label: __( 'Manage Boards', 'zenboards' ),
			desc: __( 'Enable post deletion.', 'zenboards' ),
			guest: (
				<Checkbox
					name="permissions.manage_boards.guest"
					defaultValue={values?.permissions?.manage_boards.guest}
					suffix='justify-center'
				/>
			),
			member: (
				<Checkbox
					name="permissions.manage_boards.member"
					defaultValue={values?.permissions?.manage_boards.member}
					suffix='justify-center'
				/>
			),
	
			manager: (
				<Checkbox
					name="permissions.manage_boards.manager"
					defaultValue={values?.permissions?.manage_boards.manager}
					suffix='justify-center'
				/>
			),
			admin: (
				<Checkbox
					name="permissions.manage_boards.admin"
					defaultValue={values?.permissions?.manage_boards.admin}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 5,
			label: __( 'Manage Notifications', 'zenboards' ),
			desc: __( 'Allow group creation.', 'zenboards' ),
			guest: (
				<Checkbox
					name="permissions.manage_notifications.guest"
					defaultValue={values?.permissions?.manage_notifications.guest}
					suffix='justify-center'
				/>
			),
			member: (
				<Checkbox
					name="permissions.manage_notifications.member"
					defaultValue={values?.permissions?.manage_notifications.member}
					suffix='justify-center'
				/>
			),
	
			manager: (
				<Checkbox
					name="permissions.manage_notifications.manager"
					defaultValue={values?.permissions?.manage_notifications.manager}
					suffix='justify-center'
				/>
			),
			admin: (
				<Checkbox
					name="permissions.manage_notifications.admin"
					defaultValue={values?.permissions?.manage_notifications.admin}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 6,
			label: __( 'Manage Own Tasks', 'zenboards' ),
			desc: __( 'Enable viewing community members.', 'zenboards' ),
			guest: (
				<Checkbox
					name="permissions.manage_own_tasks.guest"
					defaultValue={values?.permissions?.manage_own_tasks.guest}
					suffix='justify-center'
				/>
			),
			member: (
				<Checkbox
					name="permissions.manage_own_tasks.member"
					defaultValue={values?.permissions?.manage_own_tasks.member}
					suffix='justify-center'
				/>
			),
	
			manager: (
				<Checkbox
					name="permissions.manage_own_tasks.manager"
					defaultValue={values?.permissions?.manage_own_tasks.manager}
					suffix='justify-center'
				/>
			),
			admin: (
				<Checkbox
					name="permissions.manage_own_tasks.admin"
					defaultValue={values?.permissions?.manage_own_tasks.admin}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 7,
			label: __( 'Manage Permissions', 'zenboards' ),
			desc: __( 'Allow banning of members.', 'zenboards' ),
			guest: (
				<Checkbox
					name="permissions.manage_permissions.guest"
					defaultValue={values?.permissions?.manage_permissions.guest}
					suffix='justify-center'
				/>
			),
			member: (
				<Checkbox
					name="permissions.manage_permissions.member"
					defaultValue={values?.permissions?.manage_permissions.member}
					suffix='justify-center'
				/>
			),
	
			manager: (
				<Checkbox
					name="permissions.manage_permissions.manager"
					defaultValue={values?.permissions?.manage_permissions.manager}
					suffix='justify-center'
				/>
			),
			admin: (
				<Checkbox
					name="permissions.manage_permissions.admin"
					defaultValue={values?.permissions?.manage_permissions.admin}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 8,
			label: __( 'Manage Projects', 'zenboards' ),
			desc: __( 'Allow banning of members.', 'zenboards' ),
			guest: (
				<Checkbox
					name="permissions.manage_projects.guest"
					defaultValue={values?.permissions?.manage_projects.guest}
					suffix='justify-center'
				/>
			),
			member: (
				<Checkbox
					name="permissions.manage_projects.member"
					defaultValue={values?.permissions?.manage_projects.member}
					suffix='justify-center'
				/>
			),
	
			manager: (
				<Checkbox
					name="permissions.manage_projects.manager"
					defaultValue={values?.permissions?.manage_projects.manager}
					suffix='justify-center'
				/>
			),
			admin: (
				<Checkbox
					name="permissions.manage_projects.admin"
					defaultValue={values?.permissions?.manage_projects.admin}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 9,
			label: __( 'Manage roles', 'zenboards' ),
			desc: __( 'Allow banning of members.', 'zenboards' ),
			guest: (
				<Checkbox
					name="permissions.manage_roles.guest"
					defaultValue={values?.permissions?.manage_roles.guest}
					suffix='justify-center'
				/>
			),
			member: (
				<Checkbox
					name="permissions.manage_roles.member"
					defaultValue={values?.permissions?.manage_roles.member}
					suffix='justify-center'
				/>
			),
	
			manager: (
				<Checkbox
					name="permissions.manage_roles.manager"
					defaultValue={values?.permissions?.manage_roles.manager}
					suffix='justify-center'
				/>
			),
			admin: (
				<Checkbox
					name="permissions.manage_roles.admin"
					defaultValue={values?.permissions?.manage_roles.admin}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 10,
			label: __( 'Manage Tasks', 'zenboards' ),
			desc: __( 'Allow banning of members.', 'zenboards' ),
			guest: (
				<Checkbox
					name="permissions.manage_tasks.guest"
					defaultValue={values?.permissions?.manage_tasks.guest}
					suffix='justify-center'
				/>
			),
			member: (
				<Checkbox
					name="permissions.manage_tasks.member"
					defaultValue={values?.permissions?.manage_tasks.member}
					suffix='justify-center'
				/>
			),
	
			manager: (
				<Checkbox
					name="permissions.manage_tasks.manager"
					defaultValue={values?.permissions?.manage_tasks.manager}
					suffix='justify-center'
				/>
			),
			admin: (
				<Checkbox
					name="permissions.manage_tasks.admin"
					defaultValue={values?.permissions?.manage_tasks.admin}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 11,
			label: __( 'Delete Own Tasks', 'zenboards' ),
			desc: __( 'Allow banning of members.', 'zenboards' ),
			guest: (
				<Checkbox
					name="permissions.delete_own_tasks.guest"
					defaultValue={values?.permissions?.delete_own_tasks.guest}
					suffix='justify-center'
				/>
			),
			member: (
				<Checkbox
					name="permissions.delete_own_tasks.member"
					defaultValue={values?.permissions?.delete_own_tasks.member}
					suffix='justify-center'
				/>
			),
	
			manager: (
				<Checkbox
					name="permissions.delete_own_tasks.manager"
					defaultValue={values?.permissions?.delete_own_tasks.manager}
					suffix='justify-center'
				/>
			),
			admin: (
				<Checkbox
					name="permissions.delete_own_tasks.admin"
					defaultValue={values?.permissions?.delete_own_tasks.admin}
					suffix='justify-center'
				/>
			),
		},
	];
	return (
		<Flex { ...settingsContent }>
			<ZenTopBar
				isStickyScroll={ true }
				title={ __( 'Permissions', 'zenboards' ) }
				subtitle={ __( 'Manage Permissions', 'zenboards' ) }
				rightContent={
					<Button
						onClick={ handleSubmit }
						disabled={ ! dirty }
						{ ...primaryBtn }
					>
						{ __( 'Save changes', 'zenboards' ) }
					</Button>
				}
			/>

			<ZenTopBar
				title={ __( 'Permission', 'zenboards' ) }
				titleSize="md"
				subtitle={ __(
					'Configure the basic settings for your community.',
					'zenboards'
				) }
				subtitleSize="sm"
				subtitleWeight="normal"
				marginBottom="16px"
				padding="0"
				borderBottomWidth="0"
			/>

			<Table.ScrollArea>
				<Table.Root size="lg" mb={10}>
					<Table.Row border="1px solid #CBD1D7">
						<Table.ColumnHeader
							border={ 'none' }
							padding={ 'none' }
							margin={ '0' }
							paddingBlock={ '10px' }
							textAlign={ 'left' }
						>
							<Text marginLeft={ '10px' }>
								<ZBLabel
									type="basic"
									label={ __( 'ACTION', 'zenboards' ) }
									color="#586774"
								/>
							</Text>
						</Table.ColumnHeader>

						<Table.ColumnHeader
							paddingBlock={ '12px' }
							border={ 'none' }
							padding={ 'none' }
							margin={ '0' }
							width="115px"
							textAlign={ 'center' }
						>
							<ZBLabel
								type="basic"
								label={ __( 'GUEST', 'zenboards' ) }
								color="#586774"
							/>
						</Table.ColumnHeader>

						<Table.ColumnHeader
							paddingBlock={ '12px' }
							border={ 'none' }
							padding={ 'none' }
							margin={ '0' }
							width="115px"
							textAlign={ 'center' }
						>
							<ZBLabel
								type="basic"
								label={ __( 'MEMBER', 'zenboards' ) }
								color="#586774"
							/>
						</Table.ColumnHeader>

						<Table.ColumnHeader
							paddingBlock={ '12px' }
							border={ 'none' }
							padding={ 'none' }
							margin={ '0' }
							width="115px"
							textAlign={ 'center' }
						>
							<ZBLabel
								type="basic"
								label={ __( 'MANAGER', 'zenboards' ) }
								color="#586774"
							/>
						</Table.ColumnHeader>

						<Table.ColumnHeader
							paddingBlock={ '12px' }
							border={ 'none' }
							padding={ 'none' }
							margin={ '0' }
							width="115px"
							textAlign={ 'center' }
						>
							<ZBLabel
								type="basic"
								label={ __( 'ADMIN', 'zenboards' ) }
								color="#586774"
							/>
						</Table.ColumnHeader>
					</Table.Row>

					{ permissions.map( ( item ) => (
						<Table.Row
							key={ item.id }
							width={ '100%' }
							border="1px solid #CBD1D7"
						>
							<Table.Cell
								border={ 'none' }
								display={ 'flex' }
								flexDirection={ 'column' }
								alignItems={ 'self-start' }
								justifyContent={ 'center' }
							>
								<ZBLabel
									type="basic"
									label={ __( item?.label, 'zenboards' ) }
								/>
								<ZBLabel
									type="miniTitle"
									label={ __( item?.desc, 'zenboards' ) }
								/>
							</Table.Cell>

							<Table.Cell
								border={ 'none' }
								width="115px"
								textAlign={ 'center' }
								margin={ 'auto' }
							>
								{ item.guest }
							</Table.Cell>

							<Table.Cell
								border={ 'none' }
								textAlign={ 'center' }
								margin={ 'auto' }
							>
								{ item.member }
							</Table.Cell>

							<Table.Cell
								border={ 'none' }
								textAlign={ 'center' }
								margin={ 'auto' }
							>
								{ item.manager }
							</Table.Cell>

							<Table.Cell
								border={ 'none' }
								textAlign={ 'center' }
								margin={ 'auto' }
							>
								{ item.admin }
							</Table.Cell>
						</Table.Row>
					) ) }
				</Table.Root>
			</Table.ScrollArea>
		</Flex>
	);
};

export default Permission;
