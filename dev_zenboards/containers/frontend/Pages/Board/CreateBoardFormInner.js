import React from 'react';
import {
	Box,
	Text,
	Flex,
	Input,
	Textarea,
	VStack,
	Select,
	Portal,
	createListCollection,
} from '@chakra-ui/react';
import { Field, useFormikContext } from 'formik';
import { __ } from '@wordpress/i18n';
// import ForBackground from './ForBackground';
import CustomSwitch from '@ZComponents/CustomSwitch';
import ZenTopBar from '@ZComponents/ZenTopBar';
import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import {
	CustomOption,
	CustomSingleValue,
	PriorityPlaceholder,
} from '@ZComponents/ZenSelect';
import BoardSelect from './BoardSelect';
import IconColor from './IconColor';

const CreateBoardFormInner = () => {
	const { setFieldValue, value } = useFormikContext();
	const [ select, setSelect ] = useState();

const boardTypeOptions = [
  { label: 'Folder', value: 'folder' },
  { label: 'Kanban', value: 'kanban' },
  { label: 'Scrum', value: 'scrum' },
];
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
					{__( 'Icon & name', 'zenboards' )}
				</Text>

				<Flex marginBottom="6px" gap="12px">
					<IconColor/>
					<Field
						name="boardName"
						as={ Input }
						placeholder={__( 'Ex. Hello project', 'zenboards' )}
						size="sm"
						fontSize="14px"
						color="#000"
						border="1px solid #E0E4E8"
						borderRadius="4px"
						_placeholder={ { color: '#738496' } }
					/>
				</Flex>
			</Box>

			<Box spaceY="6px" marginTop="10px" width="100%">
				<Flex alignItems="center" gap="6px">
					<Text fontSize="14px" fontWeight=" 600">
						{__( 'Description', 'zenboards' )}
					</Text>
					<Box
						color="#586774"
						fontSize="10px"
						padding="4px 6px"
						gap="4px"
						fontWeight={ '500' }
						background="#F4F4F5"
						borderRadius=" 4px"
					>
						{__( 'optional', 'zenboards' )}
					</Box>
				</Flex>

				<Field
					as={ Textarea }
					placeholder={__( 'Add description...', 'zenboards' )}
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

  <Flex marginBottom="6px" gap="12px">
    <Field name="type">
      {({ field, form }) => (
        <BoardSelect
          field={field}
          form={form}
          options={[
            { label: 'Folder', value: 'folder' },
            { label: 'Kanban', value: 'kanban' },
            { label: 'Scrum', value: 'scrum' },
          ]}
          placeholder="Select Board Type"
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
				<ZenTopBar
					title={__( 'Make Private', 'zenboards' )}
					titleSize="md"
					subtitle={__(
						'Only you and invited members have access',
						'zenboards'
					)}
					subtitleSize="sm"
					subtitleWeight="normal"
					marginBottom="16px"
					padding="0"
					borderBottomWidth="0"
					rightContent={
						<Field name="isPrivate">
							{ ( { field } ) => (
								<CustomSwitch
									{ ...field }
									value={ field.value }
									onChange={ ( e ) =>
										setFieldValue(
											'isPrivate',
											e.target.checked
										)
									}
									name="isPrivate"
								/>
							) }
						</Field>
					}
				/>
			</Flex>
		</VStack>
	);
};

export default CreateBoardFormInner;
