import { Box, Text, Button, Input, Flex, VStack } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import ZenTopBar from '@ZComponents/ZenTopBar';
import React from 'react';
import { useState } from 'react';
import Select from 'react-select';

const Settings = () => {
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
		<Box
			maxW={{base: '100%' ,md: '100%' ,lg: "900px"}}
			marginInline="auto"
			fontFamily="Inter"
			paddingBottom="225px"
			marginTop="40px"
		>
			<form>
				<Box
					display="flex"
					justifyContent="space-between"
					width="900px"
					borderBottom="1px solid #CBD1D7"
					alignItems="center"
					paddingBlock="16px"
					marginBottom="40px"
				>
					<Box>
					 <ZenTopBar
                isStickyScroll={true}
                title={__("General", "zencommunity")}
                subtitle={__("Subscribe for notifications for cards you create", "zencommunity")}
                rightContent={
                    <Button  {...primaryBtn}>{__("Save changes", "zencommunity")}</Button>
                }
            />
						<Text
							color="#586774"
							fontFamily="Inter"
							fontSize="14px"
							fontWeight="400"
							lineHeight="20px"
						>
							{ __(
								'Manage your personal details',
								'zenboards'
							) }
						</Text>
					</Box>
					<Button
						bg="#388BFF"
						fontFamily="Inter"
						fontSize="14px"
						fontWeight="500"
						lineHeight="20px"
					>
						{ __( 'Save Changes', 'zenboards' ) }
					</Button>
				</Box>

				<Box spaceY="24px">
					<Box>
						<Text
							color="#141A24"
							fontSize="18px"
							fontWeight="500"
							lineHeight="28px"
						>
							{ __( 'Profile', 'zenboards' ) }
						</Text>
						<Text
							color="#586774"
							fontWeight="400"
							lineHeight="20px"
						>
							{ __(
								'Configure the basic settings for your profile.',
								'zenboards'
							) }
						</Text>
					</Box>

					<Flex display="flex" gap="16px">
						<Box
							height="75px"
							width="78px"
							borderRadius="100%"
							border="2px dashed #CBD1D7"
							display="flex"
							alignItems="center"
							justifyContent="center"
						>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="21"
								height="20"
								viewBox="0 0 21 20"
								fill="none"
							>
								<path
									d="M2.1665 15.8335V12.5001C2.1665 12.0399 2.5396 11.6668 2.99984 11.6668C3.46007 11.6668 3.83317 12.0399 3.83317 12.5001V15.8335C3.83317 16.0545 3.92103 16.2664 4.07731 16.4227C4.23359 16.5789 4.44549 16.6668 4.6665 16.6668H16.3332C16.5542 16.6668 16.7661 16.5789 16.9224 16.4227C17.0786 16.2664 17.1665 16.0545 17.1665 15.8335V12.5001C17.1665 12.0399 17.5396 11.6668 17.9998 11.6668C18.4601 11.6668 18.8332 12.0399 18.8332 12.5001V15.8335C18.8332 16.4965 18.5696 17.1322 18.1007 17.601C17.6319 18.0699 16.9962 18.3335 16.3332 18.3335H4.6665C4.00346 18.3335 3.36777 18.0699 2.89893 17.601C2.43009 17.1322 2.1665 16.4965 2.1665 15.8335ZM9.6665 12.5001V4.51185L6.92236 7.25599C6.59693 7.58143 6.06942 7.58143 5.74398 7.25599C5.41854 6.93055 5.41854 6.40304 5.74398 6.0776L9.91065 1.91094L9.97412 1.85397C10.3014 1.58701 10.7839 1.60584 11.089 1.91094L15.2557 6.0776C15.5811 6.40304 15.5811 6.93055 15.2557 7.25599C14.9303 7.58143 14.4027 7.58143 14.0773 7.25599L11.3332 4.51185V12.5001C11.3332 12.9604 10.9601 13.3335 10.4998 13.3335C10.0396 13.3335 9.6665 12.9604 9.6665 12.5001Z"
									fill="#141A24"
								/>
							</svg>
						</Box>

						<Box>
							{ /* <Input
								type="file"
								accept="image/*"
							/> */ }
							<Text
								color="#141A24"
								fontSize="14px"
								fontWeight="500"
								lineHeight="20px"
							>
								{ __( 'Profile image', 'zenboards' ) }
							</Text>
							<Text
								color="#586774"
								fontSize="14px"
								fontWeight="400"
								lineHeight="20px"
							>
								{ __(
									'Upload logo with recommended 180x180px size.',
									'zenboards'
								) }
							</Text>
							<Button
								size="xs"
								bg="#388BFF"
								color="#FFF"
								fontSize="12px"
								fontWeight="500"
								lineHeight="16px"
								borderRadius="4px"
								marginTop='16px'
							>
								{ __( 'Upload', 'zenboards' ) }
							</Button>
						</Box>
					</Flex>

					<Box>
						<Flex gap="16px" direction={{base: 'column', md: 'column', lg: 'row'}}>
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

					<Flex direction={{base: 'column', md: 'column', lg: 'row'}} gap="20px">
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
								placeholder={ __(
									'Select Timezone',
									'zenboards'
								) }
								styles={ customStyles }
							/>
						</Box>

						<Flex flexGrow="1" gap="20px" direction={{base: 'column', md: 'column', lg: 'row'}}>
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
			</form>
		</Box>
	);
};

export default Settings;
