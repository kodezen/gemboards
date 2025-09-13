import {
	Box,
	Text,
	Flex,
	Input,
	Textarea,
	Switch,
	VStack,
	AvatarGroup,
	Avatar,
	useConst,
} from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import React from 'react';
import { __ } from '@wordpress/i18n';
import ForBackground from './ForBackground';
import CustomSwitch from '@ZComponents/CustomSwitch';
import ZenTopBar from '@ZComponents/ZenTopBar';
import { useState } from 'react';

const FormInner = () => {
	const {setFieldValue , values}=useFormikContext()
	  const [isPrivate, setIsPrivate] = useState(false);
	return (
		<VStack
			display="flex"
			flexDirection="column"
			gap="24px"
			alignSelf="stretch"
			fontFamily="Inter"
		>
			<Box spaceY="6px" width="100%">
				<Text fontSize="14px" fontWeight=" 500" as={ 'label' }>
					{ __( 'Icon & name', 'zenboards' ) }
				</Text>

				<Flex marginBottom="6px" gap="12px">
					<ForBackground />
					<Field
						name="projectName"
						as={ Input }
						placeholder={ __( 'Ex. Hello project', 'zenboards' ) }
						size="sm"
						fontSize="14px"
						color="#738496"
						border="1px solid #E0E4E8"
						borderRadius="4px"
					/>
				</Flex>
			</Box>

			<Box spaceY="6px" marginTop="10px" width="100%">
				<Flex alignItems="center" gap="6px">
					<Text fontSize="14px" fontWeight=" 600">
						{ __( 'Description', 'zenboards' ) }
					</Text>
					<Flex
						color="#586774"
						fontSize="10px"
						fontWeight="00"
						width="50px"
						height="16px"
						minHeight="16px"
						padding="10px 4px"
						gap="4px"
						background="#F4F4F5"
						borderRadius=" 4px"
						alignItems="center"
						justifyContent="center"
					>
						{ __( 'optional', 'zenboards' ) }
					</Flex>
				</Flex>

				<Field
				  as={Textarea}
					placeholder={ __( 'Add description...', 'zenboards' ) }
					height="126px"
					borderRadius=" 4px"
					border=" 1px solid #E4E4E7"
					name='description'
				/>
			</Box>
			<Flex
				justifyContent="space-between"
				alignItems="center"
				width="100%"
			>
				<ZenTopBar
					title={ __( 'Make Private', 'zenboards' ) }
					titleSize="md"
					subtitle={ __(
						'Only you and invited members have access',
						'zenboards'
					) }
					subtitleSize="sm"
					subtitleWeight="normal"
					marginBottom="16px"
					padding="0"
					borderBottomWidth="0"
					rightContent={    <Field name="isPrivate">
            {({ field }) => (
              <CustomSwitch
                {...field}   
                value={field.value}
								onChange={(e) => setFieldValue("isPrivate", e.target.checked)}
								name="isPrivate"
              />
            )}
          </Field> }
				/>
			</Flex>
			<Flex
				justifyContent="space-between"
				width="100%"
				marginTop="10px"
				alignItems="center"
			>
				<Box>
					<Text color=" #738496" fontSize="14px" fontWeight=" 400">
						{ __( 'Share only with:', 'zenboards' ) }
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
