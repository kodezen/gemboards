import React from 'react';
import { Box, Text, Flex, Input, Textarea, VStack } from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import CustomSwitch from '@ZComponents/CustomSwitch';
import ZenTopBar from '@ZComponents/ZenTopBar';
import BoardSelect from './BoardSelect';
import { TbAlignBoxTopCenter } from 'react-icons/tb';
import IconColor from '@ZComponents/IconColor';
import { generateSlug } from '@ZUtils/helper';
import MarketingTag from '@ZComponents/MarketingTag';

const CreateBoardFormInner = () => {
	const { setFieldValue } = useFormikContext();
	const colors = [
		'#22A06B',
		'#6B38EC',
		'#388BFF',
		'#E2483D',
		'#CD519D',
		'#000',
		'#EA580C',
		'#E2B203',
		'#0891B2',
		'#E0E4E8',
	];

	const handleIconColorSaveHandler = (icon) => {
		setFieldValue('board_icon_color', icon);
	};

	return (
		<VStack
			display="flex"
			flexDirection="column"
			gap="24px"
			alignSelf="stretch"
			fontFamily="Inter"
		>
			<Box spaceY="6px" width="100%">
				<Text fontSize="14px" fontWeight=" 500" as={'label'}>
					{__('Icon & name', 'zenboards')}
				</Text>

				<Flex gap="12px" >
					<Flex
						borderRadius=" 4px"
						padding="2px 8px"
						border={'1px solid var(--zenboards-border-color)'}>
						<IconColor
							colors={colors}
							textTitle="Colors"
							defaultTextColor='var(--zenboards-primary-color)'
							textColorSaveHandler={handleIconColorSaveHandler}
						>
							<TbAlignBoxTopCenter size={20} />
						</IconColor>
					</Flex>
					<Field
						name="board_title"
						as={Input}
						placeholder={__('Ex. Hello project', 'zenboards')}
						size="sm"
						fontSize="14px"
						color="var(--zenboards-text-color)"
						border="1px solid #E0E4E8"
						borderRadius="4px"
						_placeholder={{ color: "#738496" }}
						onBlur={(e) => setFieldValue('board_slug', generateSlug(e.target.value))}
					/>
				</Flex>
			</Box>
			<Box spaceY="6px" width="100%">
				<Flex alignItems="center" gap="6px">
					<Text fontSize="14px" fontWeight=" 600">
						{__('Description', 'zenboards')}
					</Text>
					<Box
						color="var(--zenboards-text-color)"
						fontSize="10px"
						padding="4px 6px"
						gap="4px"
						fontWeight={'500'}
						background="#F4F4F5"
						borderRadius=" 4px"
					>
						{__('optional', 'zenboards')}
					</Box>
				</Flex>

				<Field
					as={Textarea}
					placeholder={__('Add description...', 'zenboards')}
					height="126px"
					borderRadius=" 4px"
					border=" 1px solid #E4E4E7"
					name="description"
				/>
			</Box>
			<Box spaceY="6px" width="100%">
				<Text fontSize="14px" fontWeight="500" as="label">
					{__('Board Type', 'zenboards')}
				</Text>

				<Flex gap="12px">
					<Field name="board_type">
						{({ field, form }) => (
							<BoardSelect
								field={field}
								form={form}
								options={[
									{ label: 'Kanban', value: 'kanban' },
									{ label: <Text>{__('Scrum', 'zenboards')} <MarketingTag tag={__('Comming', 'zenboards')}/> </Text>, value: 'scrum', isDisabled: true },
								]}
								placeholder="Select Board Type"
								suffix='width-full'
							/>
						)}
					</Field>
				</Flex>
			</Box>

			<Flex
				justifyContent="space-between"
				alignItems="center"
				width="100%"
			>
				<Flex direction="column" gap={2}>
					<Text fontSize="0.875rem" fontWeight=" 500" as={'label'} m={0}>
						{__('Make Private', 'zenboards')}
					</Text>
					<Text fontSize="0.75rem" m={0}>
						{__('Only you and invited members have access', 'zenboards')}
					</Text>
				</Flex>

				<Field
					as={CustomSwitch}
					name="is_private"
					onChange={(e) => setFieldValue('is_private', e.target.checked)}
				/>
				{/* <ZenTopBar
					title={__('Make Private', 'zenboards')}
					titleSize="md"
					subtitle={__(
						'Only you and invited members have access',
						'zenboards'
					)}
					subtitleSize="sm"
					subtitleWeight="normal"
					padding="0"
					borderBottomWidth="0"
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
			</Flex>
		</VStack>
	);
};

export default CreateBoardFormInner;
