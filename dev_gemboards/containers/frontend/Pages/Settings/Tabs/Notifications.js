import React from 'react';
import { Button, Flex, Table, Text, Spinner } from '@chakra-ui/react';
import ZenTopBar from '@GemBoardsComponents/ZenTopBar';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import {
	primaryBtn,
	settingsContent,
} from '../../../../../../assets/scss/chakra';
import ZBLabel from '@GemBoardsComponents/Chakra/Label/ZBLabel';
import Checkbox from '@GemBoardsComponents/Formik/Checkbox';

const Notifications = () => {
	const { values, handleSubmit, dirty, isSubmitting } = useFormikContext();
	const notificationInfo = [
		{
			id: 1,
			label: __('Assigned to task', 'gemboards'),
			desc: __('Triggers an alert when a user is linked to a specific task.', 'gemboards'),
			zenBoard: (
				<Checkbox
					name="notifications.assign_tasks.gemboards"
					defaultValue={values?.notifications?.assign_tasks?.gemboards}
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
			label: __('Commenting', 'gemboards'),
			desc: __('Provides updates when new comments are posted on relevant items.', 'gemboards'),
			zenBoard: (
				<Checkbox
					name="notifications.new_comment.gemboards"
					defaultValue={values?.notifications?.new_comment?.gemboards}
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
			label: __('Status changed', 'gemboards'),
			desc: __('Tracks updates when a task moves through different workflow stages.', 'gemboards'),
			zenBoard: (
				<Checkbox
					name="notifications.status_changes.gemboards"
					defaultValue={values?.notifications?.status_changes?.gemboards}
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
			label: __('Remove from task', 'gemboards'),
			desc: __('Notifies the user if they are unassigned from a task.', 'gemboards'),
			zenBoard: (
				<Checkbox
					name="notifications.unassign_tasks.gemboards"
					defaultValue={values?.notifications?.unassign_tasks?.gemboards}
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
				title={__('Notifications', 'gemboards')}
				subtitle={__('Central dashboard for managing alert preferences and staying updated on project activity.', 'gemboards')}
				rightContent={
					<Button {...primaryBtn} loading={isSubmitting} disabled={isSubmitting || !dirty} onClick={handleSubmit}>
						{isSubmitting ? (
							<>
								<Spinner
									color="var(--gemboards-primary-color)"
									css={{ "--spinner-track-color": "var(--gemboards-secondary-color)" }}
								/>

								{__('Save changes', 'gemboards')}
							</>
						) : __('Save changes', 'gemboards')}
					</Button>
				}
			/>

			<ZenTopBar
				title={__('Customize notifications', 'gemboards')}
				titleSize="md"
				subtitle={__(
					'A settings matrix to toggle GemBoards (in-app) or Email alerts for specific task and comment triggers.',
					'gemboards'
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
									label={__('Items', 'gemboards')}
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
								label={__('GemBoards', 'gemboards')}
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
								label={__('Email', 'gemboards')}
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
										'gemboards'
									)}
								/>
								<ZBLabel
									type="miniTitle"
									lineHeight="16 px"
									label={__(item?.desc, 'gemboards')}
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
