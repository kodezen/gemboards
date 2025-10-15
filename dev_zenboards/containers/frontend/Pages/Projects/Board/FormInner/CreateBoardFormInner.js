import React from 'react';
import { Box, Text, Flex, Input, Textarea, Tag, HStack } from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import Select from 'react-select';
import { TbAlignBoxTopCenter } from 'react-icons/tb';
import IconColor from '@ZComponents/IconColor';
import { generateSlug } from '@ZUtils/helper';
import MarketingTag from '@ZComponents/MarketingTag';

const CreateBoardFormInner = () => {
	const { values, setFieldValue } = useFormikContext();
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

	const boardType = [
		{ label: 'Kanban', value: 'kanban' },
		{ label: <Text>{__('Scrum', 'zenboards')} <MarketingTag tag={__('Comming', 'zenboards')} /> </Text>, value: 'scrum', isDisabled: true },
	]

	return (
		<Flex flexDirection="column" gap="24px">
			<Flex direction="column" gap="6px" width="100%">
				<Text fontSize="14px" fontWeight="500" as={'label'}>
					{__('Icon & name', 'zenboards')}
				</Text>

				<Flex gap="12px">
					<Box
						border={'1px solid var(--zenboards-border-color)'}
						borderRadius=" 4px"
						padding="8px"
					>
						<IconColor
							colors={colors}
							textTitle="Colors"
							defaultTextColor='var(--zenboards-primary-color)'
							textColorSaveHandler={handleIconColorSaveHandler}
						>
							<TbAlignBoxTopCenter size={20} />
						</IconColor>
					</Box>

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
			</Flex>

			<Flex direction="column" gap="6px" width="100%">
				<HStack gap="6px">
					<Text fontSize="14px" fontWeight=" 600">
						{__('Description', 'zenboards')}
					</Text>
					<Tag.Root>
						<Tag.Label>{__('optional', 'zenboards')}</Tag.Label>
					</Tag.Root>
				</HStack>

				<Field
					as={Textarea}
					placeholder={__('Add description...', 'zenboards')}
					height="126px"
					borderRadius=" 4px"
					border=" 1px solid #E4E4E7"
					name="description"
				/>
			</Flex>

			<Flex direction="column" gap="6px" width="100%">
				<Text fontSize="14px" fontWeight="500" as="label">
					{__('Board Type', 'zenboards')}
				</Text>

				<Select
					value={boardType.find(item => item?.value === values?.boardType)}
					onChange={(opt) => {
						console.log({opt})
						setFieldValue("board_type", opt?.value)
					}}
					options={boardType}
					placeholder={__('Select Board Type', 'zenboards')}
					className="zen-com-select"
					classNamePrefix="zen-com-select"
				/>
			</Flex>

			{/* <Flex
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
				
			</Flex> */}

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
	);
};

export default CreateBoardFormInner;
