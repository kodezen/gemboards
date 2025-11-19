import { API, plugin_root_url, runUploader } from '@ZBUtils/helper';
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import { Box, Button, Flex, IconButton, Skeleton, Text } from '@chakra-ui/react';
import { HiOutlineUpload } from 'react-icons/hi';
import { RiDeleteBin6Line } from 'react-icons/ri';
import ZBLabel from '@ZBComponents/Chakra/Label/ZBLabel';
import { useDispatch } from 'react-redux';

const propTypes = {
	name: PropTypes.string,
	value: PropTypes.number,
	imageSize: PropTypes.string,
	supportedFile: PropTypes.string,
	title: PropTypes.string,
	subtitle: PropTypes.string,
	desc: PropTypes.string,
	suffix: PropTypes.string,
};

export default function SettingsUploadImage(props) {
	const {
		title,
		subtitle,
		desc,
		name = '',
		value = 0,
		imageSize = '700x430 pixels',
		supportedFile = '.JPG, .JPEG, .PNG',
		suffix = '',
		type= 'settings'
	} = props;
	const { setFieldValue } = useFormikContext();
	const dispatch = useDispatch();

	const [attachment, setAttachment] = useState({});
	const [loading, isLoading] = useState(false);

	useEffect(() => {
		if (value) {
			isLoading(true);
			API.get(`wp/v2/media/${value}`).then((res) => {
				setAttachment({ url: res.data.source_url });
				isLoading(false);
			});
		} else {
			setAttachment({});
			isLoading(false);
		}
	}, [value]);

	const uploadImageHandler = (e) => {
		e.preventDefault();
		isLoading(true);
		runUploader().then((res) => {
			setFieldValue(name, res.id);
			setAttachment(res);
		});
		isLoading(false);
	};
	const removeFeaturedImage = () => {
		setFieldValue(name, 0);
		setAttachment({});
	};

	return (
		<React.Fragment>
			{type === "settings" ? (
				<Flex width={"100%"} justifyContent={"flex-end"} direction={'row-reverse'} gap={'16px'}>
					<Flex flexDirection="column" gap="4px" alignItems="flex-start">
						{title && <ZBLabel type="basic" label={title} />}
						{subtitle && <ZBLabel type="simple" label={subtitle} />}

						<Button bg={"var(--zenboards-primary-color)"} size={"xs"} padding={"4px 8px"} marginTop={"12px"} fontSize={"12px"}
							onClick={(e) => uploadImageHandler(e)}
						>
							{__('Upload', 'zenboards')}
						</Button>
					</Flex>

					{loading ? (
						<div className="zenboards-preloader">
							<Skeleton height="200px" />
						</div>
					) : (
						<>
							{(Object.keys(attachment).length === 0) ? (
								<Flex direction={'column'} padding={"30px"} height={"fit-content"} alignItems={"center"} border={"2px dashed #CBD1D7"} borderRadius={"100%"} >
									<HiOutlineUpload width="18px" />
								</Flex>
							) : (
								<>
									{(Object.keys(attachment).length > 0) && (
										<Flex
											backgroundImage={`url(${attachment?.url || plugin_root_url + 'assets/images/avatar_placeholder.png'}) `}
											backgroundRepeat={"no-repeat"}
											backgroundSize={"contain"}
											backgroundPosition={"right"}
											width="150px"
											height='96px'
											position={"relative"}
										>
											<Box
												variant='plain'
												rounded="full"
												position="absolute"
												left="-8px"
												top="-10px"
												height='25px'
												width='25px'
												border-radius="100%"
												background="red"
												color="white"
												padding={0}
												onClick={removeFeaturedImage}>
												<Flex width='100%' height='100%' justifyContent='center' alignItems='center'>
													<RiDeleteBin6Line size={12} />
												</Flex>
											</Box>
										</Flex>
									)}
								</>
							)}
						</>
					)}
				</Flex>
			) : (
				<Flex width={"100%"} justifyContent={"flex-end"} direction={'row-reverse'} gap={'16px'}>
					<Flex flexDirection="column" gap="4px" alignItems="flex-start">
						{title && <ZBLabel type="basic" label={title} />}
						{subtitle && <ZBLabel type="simple" label={subtitle} />}

						<Button bg={"#388BFF"} color="#fff" size={"xs"} padding={"4px 8px"} marginTop={"12px"} fontSize={"12px"}
							onClick={(e) => uploadImageHandler(e)}
						>
							{__('Upload', 'zenboards')}
						</Button>
					</Flex>

					{loading ? (
						<div className="zenboards-preloader">
							<Skeleton height="200px" />
						</div>
					) : (
						<>
							{(Object.keys(attachment).length === 0) ? (
								<Flex direction={'column'} padding={"30px"} height={"fit-content"} alignItems={"center"} border={"2px dashed #CBD1D7"} borderRadius={"100%"} >
									<HiOutlineUpload width="18px" />
								</Flex>
							) : (
								<>
									{(Object.keys(attachment).length > 0) && (
										<Flex
											backgroundImage={`url(${attachment?.url || plugin_root_url + 'assets/images/avatar_placeholder.png'}) `}
											backgroundRepeat={"no-repeat"}
											backgroundSize={"contain"}
											backgroundPosition={"right"}
											width="150px"
											height='96px'
											position={"relative"}
										>
											<Box
												variant='plain'
												rounded="full"
												position="absolute"
												left="-8px"
												top="-10px"
												height='25px'
												width='25px'
												border-radius="100%"
												background="red"
												color="white"
												padding={0}
												onClick={removeFeaturedImage}>
												<Flex width='100%' height='100%' justifyContent='center' alignItems='center'>
													<RiDeleteBin6Line size={12} />
												</Flex>
											</Box>
										</Flex>
									)}
								</>
							)}
						</>
					)}
				</Flex>
			)}
		</React.Fragment>
	);
}

SettingsUploadImage.propTypes = propTypes;
