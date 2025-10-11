import { Button, Flex, Table, Row,Text } from '@chakra-ui/react';
import React from 'react';
import ZenTopBar from '@ZComponents/ZenTopBar';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import {
	primaryBtn,
	settingsContent,
} from '../../../../../../assets/scss/chakra';
import CustomSwitch from '@ZComponents/CustomSwitch';
import ZBLabel from '@ZComponents/Chakra/Label/ZBLabel';

const Notifications = () => {
	const { handleSubmit, dirty } = useFormikContext();

	const notificationInfo = [
		{
			id: 1,
			label: __( 'Created task', 'zenboards' ),
			desc: __( 'Allow creating new posts.', 'zenboards' ),
			zenBoard: (
				<CustomSwitch
					name="admin.add_group_member"
					// value={formik.values.admin?.add_group_member}
					// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
					disabled={ false }
				/>
			),
			email: (
				<CustomSwitch
					disabled={ false }
					name="admin.add_group_member"
					// value={ rolesData?.admin?.add_group_member }
					onChange={ () =>
						handleSubmit( 'admin', 'add_group_member' )
					}
				/>
			),
		},
		{
			id: 2,
			label: __( 'Commenting', 'zenboards' ),
			desc: __( 'Allow creating new posts.', 'zenboards' ),
			zenBoard: (
				<CustomSwitch
					// name="admin.add_group_member"
					// value={formik.values.admin?.add_group_member}
					// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
					disabled={ false }
				/>
			),
			email: (
				<CustomSwitch
					disabled={ false }
					name="admin.add_group_member"
					// value={ rolesData?.admin?.add_group_member }
					onChange={ () =>
						handleSubmit( 'admin', 'add_group_member' )
					}
				/>
			),
		},
		{
			id: 3,
			label: __( 'Assigning', 'zenboards' ),
			desc: __( 'Permit replying to existing posts.', 'zenboards' ),
			zenBoard: (
				<CustomSwitch
					// name="admin.add_group_member"
					// value={formik.values.admin?.add_group_member}
					// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
					disabled={ false }
				/>
			),
			email: (
				<CustomSwitch
					disabled={ false }
					name="admin.add_group_member"
					// value={ rolesData?.admin?.add_group_member }
					onChange={ () =>
						handleSubmit( 'admin', 'add_group_member' )
					}
				/>
			),
		},
		{
			id: 4,
			label: __( 'Status changed', 'zenboards' ),
			desc: __( 'Enable post deletion.', 'zenboards' ),
			zenBoard: (
				<CustomSwitch
					name="admin.add_group_member"
					// value={formik.values.admin?.add_group_member}
					// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
					disabled={ false }
				/>
			),
			email: (
				<CustomSwitch
					disabled={ false }
					name="admin.add_group_member"
					// value={ rolesData?.admin?.add_group_member }
					onChange={ () =>
						handleSubmit( 'admin', 'add_group_member' )
					}
				/>
			),
		},
		{
			id: 5,
			label: __( 'Assigned to task', 'zenboards' ),
			desc: __( 'Allow group creation', 'zenboards' ),
			zenBoard: (
				<CustomSwitch
					name="admin.add_group_member"
					// value={formik.values.admin?.add_group_member}
					// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
					disabled={ false }
				/>
			),
			email: (
				<CustomSwitch
					disabled={ false }
					name="admin.add_group_member"
					// value={ rolesData?.admin?.add_group_member }
					onChange={ () =>
						handleSubmit( 'admin', 'add_group_member' )
					}
				/>
			),
		},
		{
			id: 6,
			label: __( 'Dates', 'zenboards' ),
			desc: __( 'Enable viewing community members.', 'zenboards' ),
			zenBoard: (
				<CustomSwitch
					name="admin.add_group_member"
					// value={formik.values.admin?.add_group_member}
					// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
					disabled={ false }
				/>
			),
			email: (
				<CustomSwitch
					disabled={ false }
					name="admin.add_group_member"
					// value={ rolesData?.admin?.add_group_member }
					onChange={ () =>
						handleSubmit( 'admin', 'add_group_member' )
					}
				/>
			),
		},
		{
			id: 8,
			label: __( 'Remove from task', 'zenboards' ),
			desc: __( 'Allow banning of members.', 'zenboards' ),
			zenBoard: (
				<CustomSwitch
					// name="admin.add_group_member"
					// value={formik.values.admin?.add_group_member}
					// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
					disabled={ false }
				/>
			),
			email: (
				<CustomSwitch
					disabled={ false }
					name="admin.add_group_member"
					// value={ rolesData?.admin?.add_group_member }
					onChange={ () =>
						handleSubmit( 'admin', 'add_group_member' )
					}
				/>
			),
		},
		{
			id: 7,
			label: __( 'Task achieve', 'zenboards' ),
			desc: __( 'Allow banning of members.', 'zenboards' ),
			zenBoard: (
				<CustomSwitch
					// name="admin.add_group_member"
					// value={formik.values.admin?.add_group_member}
					// onChange={(val) => formik.setFieldValue('admin.add_group_member', val)}
					disabled={ false }
				/>
			),
			email: (
				<CustomSwitch
					disabled={ false }
					// name="admin.add_group_member"
					// value={ rolesData?.admin?.add_group_member }
					onChange={ () =>
						handleSubmit( 'admin', 'add_group_member' )
					}
				/>
			),
		},
	];

	return (
		<Flex { ...settingsContent }>
			<ZenTopBar
				isStickyScroll={ true }
				title={ __( 'Notifications', 'zenboards' ) }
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
				title={ __( 'Customize notifications', 'zenboards' ) }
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
							padding={ '10px 0'}
							textAlign={ 'left' }
						>
							<Text marginLeft={'10px'}>
								<ZBLabel
									type="basic"
									label={ __( 'Items', 'zenboards' ) }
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
							textAlign="center"
						>
							<ZBLabel
								type="basic"
								label={ __( 'ZenBoards', 'zenboards' ) }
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
								label={ __( 'Email', 'zenboards' ) }
								color="#586774"
							/>
						</Table.ColumnHeader>
					</Table.Row>

					{ notificationInfo.map( ( item ) => (
						<Table.Row
							key={ item.id }
							width={ '100%' }
							border="1px solid #CBD1D7"
							alignItems={ 'center' }
						>
							<Table.Cell border={ 'none' }>
								<ZBLabel
									type="basic"
									lineHeight="20px"
									label={ __(
										`${ item?.label }`,
										'zenboards'
									) }
								/>
								<ZBLabel
									type="miniTitle"
									lineHeight="16 px"
									label={ __( item?.desc, 'zenboards' ) }
								/>
							</Table.Cell>

							<Table.Cell
								border={ 'none' }
								width="115px"
								textAlign={ 'center' }
							>
								{ item.zenBoard }
							</Table.Cell>
							<Table.Cell
								border={ 'none' }
								textAlign={ 'center' }
							>
								{ item.email }
							</Table.Cell>
						</Table.Row>
					) ) }
				</Table.Root>
			</Table.ScrollArea>
		</Flex>
	);
};

export default Notifications;
