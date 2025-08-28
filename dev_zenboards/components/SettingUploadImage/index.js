import { API, logo_url, runUploader } from '@Utils/helper';
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import {
	Box,
	Button,
	Flex,
	IconButton,
	Skeleton,
	Text,
} from '@chakra-ui/react';
// import { UploadIcon } from '../../../assets/staticIcons';
import { RiDeleteBin6Line } from 'react-icons/ri';
import ZBLabel from '@Components/Chakra/Labels/ZBLabel';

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

export default function SettingsUploadImage( props ) {
	const {
		title,
		subtitle,
		desc,
		name = '',
		value = 0,
		imageSize = '700x430 pixels',
		supportedFile = '.JPG, .JPEG, .PNG',
		suffix = 'radio-check',
	} = props;
	const { setFieldValue } = useFormikContext();

	const [ attachment, setAttachment ] = useState( {} );
	const [ loading, isLoading ] = useState( false );

	// useEffect(() => {
	// 	if (value) {
	// 		isLoading(true);
	// 		API.get(`wp/v2/media/${value}`).then((res) => {
	// 			setAttachment({ url: res.data.source_url });
	// 			isLoading(false);
	// 		});
	// 	} else {
	// 		setAttachment({});
	// 		isLoading(false);
	// 	}
	// }, [value]);

	const uploadImageHandler = ( e ) => {
		e.preventDefault();
		isLoading( true );
		runUploader().then( ( res ) => {
			setFieldValue( name, res.id );
			setAttachment( res );
		} );
		isLoading( false );
	};
	const removeFeaturedImage = () => {
		setFieldValue( name, 0 );
		setAttachment( {} );
	};
	// const id = _.uniqueId(name + '_');

	return (
		<React.Fragment>
			<Flex width={ '100%' } justifyContent={ 'space-between' }>
				<Flex
				width={ '100%' }
				justifyContent={ 'flex-end' }
				gap="16px"
				direction="row-reverse"
			>
					<ZBLabel
						type="basic"
						label={ __( 'Profile image', 'zenboards' ) }
					/>
					<ZBLabel
						type="simple"
						label={ __(
							'Upload logo with recommended 180x180px size.',
							'zenboards'
						) }
					/>
					<Button
						bg={ 'var(--zenboards-primary-color)' }
						size={ 'xs' }
						padding={ '4px 8px' }
						marginTop={ '12px' }
						fontSize={ '12px' }
						onClick={ ( e ) => uploadImageHandler( e ) }
					>
						{ __( 'Upload', 'zenboards' ) }
					</Button>
				</Flex>

				{ loading ? (
					<div className="zenboards-preloader">
						{ /* <Preloader /> */ }
						<Skeleton height="200px" />
					</div>
				) : (
					<>
						{ Object.keys( attachment ).length === 0 ? (
							<Flex
								direction={ 'column' }
								padding={ '20px' }
								height={ 'fit-content' }
								alignItems={ 'center' }
								border={ '1px dashed #CBD1D7' }
								borderRadius={ '8px' }
							>
								{/* <UploadIcon width="18px" /> */}
								<Text fontSize="12px" fontWeight="600">
									Logo
								</Text>
							</Flex>
						) : (
							<>
								{ Object.keys( attachment ).length > 0 && (
									<Flex
										backgroundImage={ `url(${ attachment.url })` }
										backgroundRepeat={ 'no-repeat' }
										backgroundSize={ 'contain' }
										backgroundPosition={ 'right' }
										width={ '150px' }
										position={ 'relative' }
									>
										<Button
											size="xs"
											rounded="full"
											position="absolute"
											right="0"
											top="-18px"
											border-radius="100%"
											background="red"
											color="white"
											onClick={ removeFeaturedImage }
										>
											<RiDeleteBin6Line size={ 20 } />
										</Button>
									</Flex>
								) }
							</>
						) }
					</>
				) }
			</Flex>
		</React.Fragment>
	);
}

SettingsUploadImage.propTypes = propTypes;
