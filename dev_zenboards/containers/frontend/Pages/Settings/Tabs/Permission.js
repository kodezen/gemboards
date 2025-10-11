import { Button, Flex, Table, Text } from '@chakra-ui/react';
import React from 'react';
import {
	primaryBtn,
	settingsContent,
} from '../../../../../../assets/scss/chakra';
import ZenTopBar from '@ZComponents/ZenTopBar';
import ZBLabel from '@ZComponents/Chakra/Label/ZBLabel';
import { __ } from '@wordpress/i18n';
import CustomSwitch from '@ZComponents/CustomSwitch';
import { useFormikContext } from 'formik';

const generalPermissions = [
	{
		id: 1,
		label: __( 'Invite members', 'zenboards' ),
		desc: __( 'Allow creating new posts.', 'zenboards' ),
		guest: (
			<CustomSwitch
			// name="admin.add_group_member"
			// value={formik.values.admin?.add_group_member}
			// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
			disabled={ false }
			/>
		),
		member: (
			<CustomSwitch
				disabled={ false }
				// name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),

		manager: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
		admin: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
	},
	{
		id: 2,
		label: __( 'Manage users', 'zenboards' ),
		desc: __( 'Allow creating new posts..', 'zenboards' ),
		guest: (
			<CustomSwitch
			// name="admin.add_group_member"
			// value={formik.values.admin?.add_group_member}
			// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
			// disabled={ false }
			/>
		),
		member: (
			<CustomSwitch
				disabled={ false }
				// name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),

		manager: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
		admin: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
	},
	{
		id: 3,
		label: __( 'Edit statuses', 'zenboards' ),
		desc: __( 'Permit replying to existing posts', 'zenboards' ),
		guest: (
			<CustomSwitch
			// name="admin.add_group_member"
			// value={formik.values.admin?.add_group_member}
			// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
			// disabled={ false }
			/>
		),
		member: (
			<CustomSwitch
				disabled={ false }
				// name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),

		manager: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
		admin: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
	},
	{
		id: 4,
		label: __( 'Manage label', 'zenboards' ),
		desc: __( 'Enable post deletion.', 'zenboards' ),
		guest: (
			<CustomSwitch
			// name="admin.add_group_member"
			// value={formik.values.admin?.add_group_member}
			// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
			// disabled={ false }
			/>
		),
		member: (
			<CustomSwitch
				disabled={ false }
				// name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),

		manager: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
		admin: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
	},
	{
		id: 5,
		label: __( 'Manage custom fields', 'zenboards' ),
		desc: __( 'Allow group creation.', 'zenboards' ),
		guest: (
			<CustomSwitch
			// name="admin.add_group_member"
			// value={formik.values.admin?.add_group_member}
			// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
			// disabled={ false }
			/>
		),
		member: (
			<CustomSwitch
				disabled={ false }
				// name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),

		manager: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
		admin: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
	},
	{
		id: 6,
		label: __( 'Create project', 'zenboards' ),
		desc: __( 'Enable viewing community members.', 'zenboards' ),
		guest: (
			<CustomSwitch
			// name="admin.add_group_member"
			// value={formik.values.admin?.add_group_member}
			// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
			// disabled={ false }
			/>
		),
		member: (
			<CustomSwitch
				disabled={ false }
				// name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),

		manager: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
		admin: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
	},
	{
		id: 7,
		label: __( 'Delete items', 'zenboards' ),
		desc: __( 'Allow banning of members.', 'zenboards' ),
		guest: (
			<CustomSwitch
			// name="admin.add_group_member"
			// value={formik.values.admin?.add_group_member}
			// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
			// disabled={ false }
			/>
		),
		member: (
			<CustomSwitch
				disabled={ false }
				// name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),

		manager: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
		admin: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
	},
	{
		id: 8,
		label: __( 'Comment on tasks/docs', 'zenboards' ),
		desc: __( 'Allow banning of members.', 'zenboards' ),
		guest: (
			<CustomSwitch
			// name="admin.add_group_member"
			// value={formik.values.admin?.add_group_member}
			// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
			// disabled={ false }
			/>
		),
		member: (
			<CustomSwitch
				disabled={ false }
				// name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),

		manager: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
		admin: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
	},
];

const advancedPermission =[
		{
		id: 1,
		label: __( 'Request access', 'zenboards' ),
		desc: __( 'Allow creating new posts.', 'zenboards' ),
		guest: (
			<CustomSwitch
			// name="admin.add_group_member"
			// value={formik.values.admin?.add_group_member}
			// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
			// disabled={ false }
			/>
		),
		member: (
			<CustomSwitch
				disabled={ false }
				// name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),

		manager: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
		admin: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
	},
	{
		id: 2,
		label: __( 'Block public sharing', 'zenboards' ),
		desc: __( 'Permit replying to existing posts', 'zenboards' ),
		guest: (
			<CustomSwitch
			// name="admin.add_group_member"
			// value={formik.values.admin?.add_group_member}
			// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
			// disabled={ false }
			/>
		),
		member: (
			<CustomSwitch
				disabled={ false }
				// name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),

		manager: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
		admin: (
			<CustomSwitch
				disabled={ false }
				name="admin.add_group_member"
				// value={ rolesData?.admin?.add_group_member }
				onChange={ () => handleSubmit( 'admin', 'add_group_member' ) }
			/>
		),
	},
]
const Permission = () => {
	const { handleSubmit, dirty } = useFormikContext();
	return (
		<Flex { ...settingsContent }>
			<ZenTopBar
				isStickyScroll={ true }
				title={ __( 'Permissions', 'zenboards' ) }
				subtitle={ __( 'Manage your personal details', 'zenboards' ) }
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
				title={ __( 'General permission', 'zenboards' ) }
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

					{ generalPermissions.map( ( item ) => (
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

			<ZenTopBar
				title={ __( 'Advanced permissions', 'zenboards' ) }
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
				<Table.Root size="lg">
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

					{ advancedPermission.map( ( item ) => (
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
