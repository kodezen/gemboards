
import React from 'react'
import { Box, Text, Button, Input, Flex, VStack } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import ZenTopBar from '@ZComponents/ZenTopBar';
import { useFormikContext } from 'formik';
import { useState } from 'react';
import Select from 'react-select';
import {
	primaryBtn,
	settingsContent,
} from '../../../../../../assets/scss/chakra';
// import SettingsUploadImage from '@ZComponents/SettingUploadImage';

const MySettings = () => {
	const [ selectedTimezone, setSelectedTimezone ] = useState( null );
	const [ selectedTimeFormat, setSelectedTimeFormat ] = useState( null );
	const [ selectedDateFormat, setSelectedDateFormat ] = useState( null );

	const customStyles = {
		control: ( provided ) => ( {
			...provided,
			border: '1px solid #E0E4E8',
		} ),
		menu: ( provided ) => ( {
			...provided,
			backgroundColor: 'white',
			marginTop: 0,
		} ),
		option: ( provided, state ) => ( {
			...provided,
			backgroundColor: state.isFocused ? '#e6f0ff' : 'white',
			color: 'black',
			cursor: 'pointer',
			fontSize: '14px',
		} ),
		singleValue: ( provided ) => ( {
			...provided,
			color: 'black',
			fontSize: '14px',
			fontWeight: '400',
		} ),
		placeholder: ( provided ) => ( {
			...provided,
			color: 'gray',
			fontSize: '14px',
		} ),
	};

	const timeFormatoptions = [
		{ value: '12 hours', label: '12 hours' },
		{ value: '24 hours', label: '24 hours' },
	];

	const dateFormatoptions = [
		{ value: 'dd/mm/yyyy', label: 'dd/mm/yyyy' },
		{ value: 'mm/dd/yyyy', label: 'mm/dd/yyyy' },
		{ value: 'yyyy/mm/dd', label: 'yyyy/mm/dd' },
	];

	const timezoneFormatoptions = [
		{ value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
		{ value: 'Europe/London', label: 'UTC+00:00 — London' },
		{ value: 'Europe/Paris', label: 'UTC+01:00 — Paris' },
		{ value: 'America/New_York', label: 'UTC−05:00 — New York (EST)' },
		{
			value: 'America/Los_Angeles',
			label: 'UTC−08:00 — Los Angeles (PST)',
		},
		{ value: 'Asia/Dhaka', label: 'UTC+06:00 — Dhaka' },
		{ value: 'Asia/Dubai', label: 'UTC+04:00 — Dubai' },
		{ value: 'Asia/Tokyo', label: 'UTC+09:00 — Tokyo' },
		{ value: 'Australia/Sydney', label: 'UTC+10:00 — Sydney' },
	];

	return (
		<Flex { ...settingsContent }>
			<ZenTopBar
				isStickyScroll={ true }
				title={ __( 'My Settings', 'zenboards' ) }
				subtitle={ __( 'Manage your personal details', 'zenboards' ) }
				rightContent={
					<Button { ...primaryBtn }>
						{ __( 'Save changes', 'zenboards' ) }
					</Button>
				}
			/>


  <ZenTopBar
        title={__("Profile", "zenboards")} titleSize="md"
        subtitle={__("Configure the basic settings for your profile.", "zenboards")} subtitleSize="sm" subtitleWeight="normal"
        marginBottom="16px"
        padding="0"
        borderBottomWidth="0"
      />

			<Box spaceY="24px">
				<Box
					width="100%"
					paddingY="24px"
					gap="24px"
					display="flex"
					flexDirection="column"
					alignItems="center"
					bg="#FFF"
					borderRadius="4px"
				>
					{/* <SettingsUploadImage
						name="lessons_topbar_logo"
						title={ __( 'Topbar Logo', 'academy' ) }
						imageSize={ 'Recommended Size: 80x80 pixel' }
						// value={
						// 	values.lessons_topbar_logo
						// 		? values.lessons_topbar_logo
						// 		: 0
						// }
						// saveValueHandler={ setFieldValue }
					/> */}
				</Box>
        
				<Box>
					<Flex
						gap="16px"
						direction={ {
							base: 'column',
							md: 'column',
							lg: 'row',
						} }
					>
						<Box flexGrow="1">
							<Text
								fontFamily="Inter"
								fontSize="14px"
								fontWeight="500"
								lineHeight="20px"
								marginBottom="6px"
							>
								{ __( 'First Name', 'zenboards' ) }
							</Text>
							<Input
								placeholder={ __( 'Ex. Doe', 'zenboards' ) }
								type="text"
							/>
						</Box>

						<Box flexGrow="1">
							<Text
								fontFamily="Inter"
								fontSize="14px"
								fontWeight="500"
								lineHeight="20px"
								marginBottom="6px"
							>
								{ __( 'Last Name', 'zenboards' ) }
							</Text>
							<Input
								placeholder={ __( 'Ex. Doe', 'zenboards' ) }
								type="text"
							/>
						</Box>
					</Flex>
					<Box width="100%" marginTop="20px">
						<Text
							fontFamily="Inter"
							fontSize="14px"
							fontWeight="500"
							lineHeight="20px"
							marginBottom="6px"
						>
							{ __( 'Email', 'zenboards' ) }
						</Text>
						<Input
							placeholder={ __(
								'johndoe@example.com',
								'zenboards'
							) }
							type="email"
						/>
					</Box>
				</Box>

				<Box>
					<Text
						color="#141A24"
						fontSize="18px"
						fontWeight="500"
						lineHeight="28px"
					>
						{ __( 'Time preferences', 'zenboards' ) }
					</Text>
					<Text
						color="#738496"
						fontSize="14px"
						fontWeight="400"
						lineHeight="20px"
					>
						{ __(
							'Configure the basic settings for your community.',
							'zenboards'
						) }
					</Text>
				</Box>

				<Flex
					direction={ {
						base: 'column',
						md: 'column',
						lg: 'row',
					} }
					gap="20px"
				>
					<Box flexGrow="1">
						<Text
							fontFamily="Inter"
							fontSize="14px"
							fontWeight="500"
							lineHeight="20px"
							marginBottom="6px"
						>
							{ __( 'Preferred timezone', 'zenboards' ) }
						</Text>
						<Select
							value={ selectedTimezone }
							components={ {
								IndicatorSeparator: () => null,
							} }
							onChange={ setSelectedTimezone }
							options={ timezoneFormatoptions }
							placeholder={ __( 'Select Timezone', 'zenboards' ) }
							styles={ customStyles }
						/>
					</Box>

					<Flex
						flexGrow="1"
						gap="20px"
						direction={ {
							base: 'column',
							md: 'column',
							lg: 'row',
						} }
					>
						<Box flexGrow="1">
							<Text
								fontFamily="Inter"
								fontSize="14px"
								fontWeight="500"
								lineHeight="20px"
								marginBottom="6px"
							>
								{ __( 'Time format', 'zenboards' ) }
							</Text>

							<Select
								value={ selectedTimeFormat }
								components={ {
									IndicatorSeparator: () => null,
								} }
								onChange={ setSelectedTimeFormat }
								options={ timeFormatoptions }
								placeholder={ __(
									'Select Time Format',
									'zenboards'
								) }
								styles={ customStyles }
							/>
						</Box>

						<Box flexGrow="1" marginBottom="20px">
							<Text
								fontFamily="Inter"
								fontSize="14px"
								fontWeight="500"
								lineHeight="20px"
								marginBottom="6px"
							>
								{ __( 'Date format', 'zenboards' ) }
							</Text>
							<Select
								value={ selectedDateFormat }
								components={ {
									IndicatorSeparator: () => null,
								} }
								onChange={ setSelectedDateFormat }
								options={ dateFormatoptions }
								placeholder={ __(
									'Select Date Format',
									'zenboards'
								) }
								styles={ customStyles }
							/>
						</Box>
					</Flex>
				</Flex>
			</Box>
		</Flex>
	);
};

export default MySettings;