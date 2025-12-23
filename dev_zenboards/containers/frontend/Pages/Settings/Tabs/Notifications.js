import { Button, Flex, Table, Text, Spinner } from '@chakra-ui/react';
import React from 'react';
import ZenTopBar from '@ZBComponents/ZenTopBar';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import {
	primaryBtn,
	settingsContent,
} from '../../../../../../assets/scss/chakra';
import ZBLabel from '@ZBComponents/Chakra/Label/ZBLabel';
import Checkbox from '@ZBComponents/Formik/Checkbox';

const Notifications = () => {
	const { values, handleSubmit, dirty, isSubmitting } = useFormikContext();
	const notificationInfo = [
		{
			id: 1,
			label: __('Assigned to task', 'zenboards'),
			desc: __('Allow creating new posts.', 'zenboards'),
			zenBoard: (
				<Checkbox
					name="notifications.assign_tasks.zenboards"
					defaultValue={values?.notifications?.assign_tasks?.zenboards}
					suffix='justify-center'
				/>
			),
			email: (
				<Checkbox
					name="notifications.assign_tasks.email"
					defaultValue={values?.notifications?.assign_tasks?.email}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 2,
			label: __('Commenting', 'zenboards'),
			desc: __('Allow creating new posts.', 'zenboards'),
			zenBoard: (
				<Checkbox
					name="notifications.new_comment.zenboards"
					defaultValue={values?.notifications?.new_comment?.zenboards}
					suffix='justify-center'
				/>
			),
			email: (
				<Checkbox
					name="notifications.new_comment.email"
					defaultValue={values?.notifications?.new_comment?.email}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 4,
			label: __('Status changed', 'zenboards'),
			desc: __('Enable post deletion.', 'zenboards'),
			zenBoard: (
				<Checkbox
					name="notifications.status_changes.zenboards"
					defaultValue={values?.notifications?.status_changes?.zenboards}
					suffix='justify-center'
				/>
			),
			email: (
				<Checkbox
					name="notifications.status_changes.email"
					defaultValue={values?.notifications?.status_changes?.email}
					suffix='justify-center'
				/>
			),
		},
		{
			id: 8,
			label: __('Remove from task', 'zenboards'),
			desc: __('Allow banning of members.', 'zenboards'),
			zenBoard: (
				<Checkbox
					name="notifications.unassign_tasks.zenboards"
					defaultValue={values?.notifications?.unassign_tasks?.zenboards}
					suffix='justify-center'
				/>
			),
			email: (
				<Checkbox
					name="notifications.unassign_tasks.email"
					defaultValue={values?.notifications?.unassign_tasks?.email}
					suffix='justify-center'
				/>
			),
		},
	];

	return (
		<Flex {...settingsContent}>
			<ZenTopBar
				isStickyScroll={true}
				title={__('Notifications', 'zenboards')}
				subtitle={__('Manage your personal details', 'zenboards')}
				rightContent={
					<Button {...primaryBtn} loading={isSubmitting} disabled={isSubmitting || !dirty} onClick={handleSubmit}>
						{isSubmitting ? (
							<>
								<Spinner
									color="var(--zenboards-primary-color)"
									css={{ "--spinner-track-color": "var(--zenboards-secondary-color)" }}
								/>

								{__('Save changes', 'zenboards')}
							</>
						) : __('Save changes', 'zenboards')}
					</Button>
				}
			/>

			<ZenTopBar
				title={__('Customize notifications', 'zenboards')}
				titleSize="md"
				subtitle={__(
					'Configure the basic settings for your projects.',
					'zenboards'
				)}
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
							border={'none'}
							padding={'10px 0'}
							textAlign={'left'}
						>
							<Text marginLeft={'10px'}>
								<ZBLabel
									type="basic"
									label={__('Items', 'zenboards')}
									color="#586774"
								/>
							</Text>
						</Table.ColumnHeader>

						<Table.ColumnHeader
							paddingBlock={'12px'}
							border={'none'}
							padding={'none'}
							margin={'0'}
							width="115px"
							textAlign="center"
						>
							<ZBLabel
								type="basic"
								label={__('ZenBoards', 'zenboards')}
								color="#586774"
							/>
						</Table.ColumnHeader>

						<Table.ColumnHeader
							paddingBlock={'12px'}
							border={'none'}
							padding={'none'}
							margin={'0'}
							width="115px"
							textAlign={'center'}
						>
							<ZBLabel
								type="basic"
								label={__('Email', 'zenboards')}
								color="#586774"
							/>
						</Table.ColumnHeader>
					</Table.Row>

					{notificationInfo.map((item) => (
						<Table.Row
							key={item.id}
							width={'100%'}
							border="1px solid #CBD1D7"
							alignItems={'center'}
						>
							<Table.Cell border={'none'}>
								<ZBLabel
									type="basic"
									lineHeight="20px"
									label={__(
										`${item?.label}`,
										'zenboards'
									)}
								/>
								<ZBLabel
									type="miniTitle"
									lineHeight="16 px"
									label={__(item?.desc, 'zenboards')}
								/>
							</Table.Cell>

							<Table.Cell
								border={'none'}
								width="115px"
								textAlign={'center'}
							>
								{item.zenBoard}
							</Table.Cell>
							<Table.Cell
								border={'none'}
								textAlign={'center'}
							>
								{item.email}
							</Table.Cell>
						</Table.Row>
					))}
				</Table.Root>
			</Table.ScrollArea>
		</Flex>
	);
};

export default Notifications;
