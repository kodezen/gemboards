import React from 'react';
import { Box, Text, Flex, Input, Textarea, Tag, HStack, Icon, Span } from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import Select from 'react-select';
import IconColor from '@GemBoardsComponents/IconColor';
import { generateSlug, kodeZenCustomColors } from '@GemBoardsUtils/helper';
import { boardIcon } from '../../../../assets/staticIcons';
import { commonInput } from '../../../../assets/scss/chakra';

const CreateBoardFormInner = () => {
	const { values, setFieldValue } = useFormikContext();

	const handleIconColorSaveHandler = (icon) => {
		setFieldValue('board_icon_color', icon);
	};

	const boardType = [
		{ label: 'Kanban', value: 'kanban' },
		{ label:__('Scrum', 'gemboards'), value: 'scrum'},
	]

	const getRandomColor = () => {
		return kodeZenCustomColors[Math.floor(Math.random() * kodeZenCustomColors.length)];
	};
	
	return (
		<Flex flexDirection="column" gap="24px">
			<Flex direction="column" gap="6px" width="100%">
				<Text fontSize="14px" fontWeight="500" as={'label'}>
					{__('Icon & name ', 'gemboards')}
					<Span color="red">*</Span>
				</Text>

				<Flex gap="12px">
					<Box
						border={'1px solid var(--gemboards-border-color)'}
						borderRadius=" 4px"
						padding="8px"
					>
						<IconColor
							colors={kodeZenCustomColors}
							textTitle="Colors"
							defaultTextColor='var(--gemboards-primary-color)'
							textColorSaveHandler={handleIconColorSaveHandler}
						>
							<Icon boxSize="16px" color={getRandomColor() || values?.board_icon_color}>{boardIcon}</Icon>
						</IconColor>
					</Box>

					<Field
						name="board_title"
						as={Input}
						placeholder={__('Ex. Dev Team', 'gemboards')}
						size="sm"
						fontSize="14px"
						color="var(--gemboards-text-color)"
						{...commonInput}
						borderRadius="4px"
						_placeholder={{ color: "#738496" }}
						onBlur={(e) => setFieldValue('board_slug', generateSlug(e.target.value))}
					/>
				</Flex>
			</Flex>

			<Flex direction="column" gap="6px" width="100%">
				<HStack gap="6px">
					<Text fontSize="14px" fontWeight=" 600">
						{__('Description', 'gemboards')}
					</Text>
					<Tag.Root>
						<Tag.Label>{__('optional', 'gemboards')}</Tag.Label>
					</Tag.Root>
				</HStack>

				<Field
					as={Textarea}
					placeholder={__('Add description...', 'gemboards')}
					height="126px"
					borderRadius=" 4px"
					fontSize="14px"
					color="var(--gemboards-text-color)"
					{...commonInput}
					name="description"
				/>
			</Flex>

			<Flex direction="column" gap="6px" width="100%">
				<Text fontSize="14px" fontWeight="500" as="label">
					{__('Board Type ', 'gemboards')}
					<Span color="red">*</Span>
				</Text>

				<Select
					value={boardType.find(item => item?.value === values?.board_type)}
					onChange={(opt) =>
						setFieldValue("board_type", opt?.value)
					}
					options={boardType}
					placeholder={__('Select Board Type', 'gemboards')}
					className="gemboards-select gemboards-select--create-board"
					classNamePrefix="gemboards-select"
				/>
			</Flex>

			{/* <Flex
				justifyContent="space-between"
				alignItems="center"
				width="100%"
			>
				<Flex direction="column" gap={2}>
					<Text fontSize="0.875rem" fontWeight=" 500" as={'label'} m={0}>
						{__('Make Private', 'gemboards')}
					</Text>
					<Text fontSize="0.75rem" m={0}>
						{__('Only you and invited members have access', 'gemboards')}
					</Text>
				</Flex>

				<Field
					as={CustomSwitch}
					name="is_private"
					onChange={(e) => setFieldValue('is_private', e.target.checked)}
				/>
				
			</Flex> */}

			{/* <ZenTopBar
				title={__('Make Private', 'gemboards')}
				titleSize="md"
				subtitle={__(
					'Only you and invited members have access',
					'gemboards'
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
	);
};

export default CreateBoardFormInner;
