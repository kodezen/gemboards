import {
	Box,
	Text,
	Flex,
	Input,
	Textarea,
	VStack,
	AvatarGroup,
	Avatar,
} from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import React from 'react';
import { __ } from '@wordpress/i18n';
import CustomSwitch from '@ZComponents/CustomSwitch';
import ZenTopBar from '@ZComponents/ZenTopBar';
import IconColor from '@ZComponents/IconColor';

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

const FormInner = () => {
	const { setFieldValue } = useFormikContext();

	const upperCaseLetters = Array.from({length: 26}, (_, i) => String.fromCharCode(65 + i));
	return (
		<VStack
			display="flex"
			flexDirection="column"
			gap="24px"
			alignSelf="stretch"
			fontFamily="Inter"
		>
			<Flex direction="column" gap="8px" spaceY="6px" width="100%" >
				<Text fontSize="14px" fontWeight=" 500" as={'label'}>
					{__('Color & name', 'zenboards')}
				</Text>

				<Flex gap="12px">
					<IconColor
						colors={colors}
						textTitle="Colors"
						defaultTextColor='var(--zenboards-primary-color)'
						letters={upperCaseLetters}
						defaultLetter="M"
						letterTitle="Letters"
					>
						{__('M', 'zenboards')}
					</IconColor>
					<Field
						name="name"
						as={Input}
						placeholder={__('Ex. Hello project', 'zenboards')}
						size="sm"
						fontSize="14px"
						color="var(--zenboards-text-color)"
						border="1px solid #E0E4E8"
						borderRadius="4px"
						_placeholder={{ color: "#738496" }}
					/>
				</Flex>
			</Flex>

			<Box spaceY="6px" width="100%">
				<Flex alignItems="center" gap="6px">
					<Text fontSize="14px" fontWeight=" 600">
						{__('Description', 'zenboards')}
					</Text>
					<Box
						color="#586774"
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
			<Flex
				justifyContent="space-between"
				alignItems="center"
				width="100%"
			>
				<ZenTopBar
					title={__('Make Private', 'zenboards')}
					titleSize="md"
					subtitle={__('Only you and invited members have access', 'zenboards')}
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
				/>
			</Flex>
			<Flex
				justifyContent="space-between"
				width="100%"
				alignItems="center"
			>
				<Box>
					<Text color=" #738496" fontSize="14px" >
						{__('Share only with:', 'zenboards')}
					</Text>
				</Box>

				<AvatarGroup gap="0" spaceX="-3" size="lg">
					<Avatar.Root>
						<Avatar.Fallback name="Uchiha Sasuke" />
						<Avatar.Image src="https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd" />
					</Avatar.Root>

					<Avatar.Root>
						<Avatar.Fallback name="Baki Ani" />
						<Avatar.Image src="https://cdn.myanimelist.net/r/84x124/images/characters/7/284129.webp?s=a8998bf668767de58b33740886ca571c" />
					</Avatar.Root>

					<Avatar.Root variant="solid">
						<Avatar.Fallback>+3</Avatar.Fallback>
					</Avatar.Root>
				</AvatarGroup>
			</Flex>
		</VStack>
	);
};

export default FormInner;
