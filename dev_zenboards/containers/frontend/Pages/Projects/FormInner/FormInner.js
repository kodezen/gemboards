import React from 'react';
import {
	Box,
	Text,
	Flex,
	Input,
	Textarea,
	VStack,
	AvatarGroup,
	Avatar,
	Tag,
} from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
import CustomSwitch from '@ZComponents/CustomSwitch';
import ZenTopBar from '@ZComponents/ZenTopBar';
import ForBackground from './ForBackground';
import { generateSlug } from '@ZUtils/helper';

const FormInner = () => {
	const { setFieldValue } = useFormikContext();

	return (
		<Flex flexDirection="column" gap="24px">
			<Flex direction="column" gap="6px" width="100%">
				<Text fontSize="14px" fontWeight="500">
					{__('Color & name', 'zenboards')}
				</Text>

				<Flex gap="12px">
					<ForBackground />
					<Field
						name="title"
						as={Input}
						placeholder={__('Ex. Hello project', 'zenboards')}
						size="sm"
						fontSize="14px"
						color="var(--zenboards-text-color)"
						border="1px solid #E0E4E8"
						borderRadius="4px"
						_placeholder={{ color: "#738496" }}
						onBlur={(e) => setFieldValue('slug', generateSlug(e.target.value))}
					/>
				</Flex>
			</Flex>

			<Flex direction="column" gap="6px" width="100%">
				<Flex alignItems="center" gap="6px">
					<Text fontSize="14px" fontWeight="500">
						{__('Description', 'zenboards')}
					</Text>
					<Tag.Root>
						<Tag.Label>{__('optional', 'zenboards')}</Tag.Label>
					</Tag.Root>
				</Flex>

				<Field
					as={Textarea}
					placeholder={__('Add description...', 'zenboards')}
					height="126px"
					borderRadius=" 4px"
					border=" 1px solid #E4E4E7"
					name="description"
				/>
			</Flex>

			<ZenTopBar
				title={__('Make Private', 'zenboards')}
				titleSize="14px"
				titleWeight="500"
				subtitle={__('Only you and invited members have access', 'zenboards')}
				subtitleSize="12px"
				subtitleWeight="normal"
				padding="0"
				borderBottomWidth="0"
				marginBottom="0"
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

			<Flex gap="6px" width="100%">
				<Flex direction="column" gap="6px" width="100%">
					<Text fontSize="14px" fontWeight="500">
						{__('Share only with', 'zenboards')}
					</Text>
					<Text fontSize="12px" fontWeight="400" color="#738496">
						{__('Only added person will be able to view this project', 'zenboards')}
					</Text>
				</Flex>

				<AvatarGroup gap="0" spaceX="-3" size="xs">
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
		</Flex>
	);
};

export default FormInner;
