import React, { useState, useEffect } from 'react';
import { 
    Box, 
    Image,
    IconButton,
    Portal,
    Spinner,
    Text
} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { site_url } from '@GemBoardsUtils/helper';
import { AiOutlineClose } from 'react-icons/ai';

const getImageSrc = (attachment) => {
    if (attachment?.path) {
        return site_url + attachment.path;
    }
    if (attachment?.url) {
        return attachment.url;
    }
    if (attachment?.file instanceof File) {
        return URL.createObjectURL(attachment.file);
    }
    return null;
};

const ImageFullScreenPreview = ({ attachment, idx }) => {
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);

    const src = getImageSrc(attachment);

    const openFullscreen = () => {
        setIsFullscreen(true);
        setImageLoaded(false);
        setImageError(false);
    };

    const closeFullscreen = () => setIsFullscreen(false);

    useEffect(() => {
        const handleEsc = (event) => {
            if (event.key === 'Escape') closeFullscreen();
        };

        if (isFullscreen) {
            document.addEventListener('keydown', handleEsc);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            document.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = 'unset';
        };
    }, [isFullscreen]);

    useEffect(() => {
        return () => {
            if (attachment?.file instanceof File) {
                URL.revokeObjectURL(src);
            }
        };
    }, [attachment, src]);

    return (
        <>
            <Box
                mt={2}
                minWidth={"150px"}
                maxWidth={"150px"}
                height={"150px"}
                cursor="pointer"
                onClick={openFullscreen}
                _hover={{ 
                    opacity: 0.8,
                    transform: 'scale(1.02)',
                    boxShadow: 'lg'
                }}
                transition="all 0.2s"
                borderRadius="md"
                overflow="hidden"
                position="relative"
                bg="gray.100"
                role="button"
                tabIndex={0}
            >
                <Image
                    width={'100%'}
                    height={'100%'}
                    src={src}
                    alt={`Attachment ${idx + 1}`}
                    objectFit="cover"
                    fallback={
                        <Box 
                            display="flex" 
                            alignItems="center" 
                            justifyContent="center" 
                            height="100%"
                            color="gray.500"
                        >
                            🖼️
                        </Box>
                    }
                />
            </Box>

            {isFullscreen && (
                <Portal>
                    <Box
                        position="fixed"
                        top={0}
                        left={0}
                        width="100vw"
                        height="100vh"
                        bg="rgba(41, 42, 46, 0.28)"
                        zIndex={9999}
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        onClick={closeFullscreen}
                    >
                        <IconButton
                            aria-label="Close fullscreen view"
                            icon={<AiOutlineClose />}
                            position="absolute"
                            top={4}
                            right={4}
                            variant="ghost"
                            color="white"
                            size="lg"
                            _hover={{ bg: "rgba(41, 42, 46, 0.28)" }}
                            onClick={closeFullscreen}
                            zIndex={10}
                        />

                        {!imageLoaded && !imageError && (
                            <Box
                                position="absolute"
                                display="flex"
                                flexDirection="column"
                                alignItems="center"
                                gap={4}
                                color="white"
                            >
                                <Spinner size="xl" />
                                <Text>Loading image...</Text>
                            </Box>
                        )}

                        {imageError && (
                            <Box color="white" textAlign="center" p={4}>
                                <Text fontSize="xl" mb={2}>😞</Text>
                                <Text>Failed to load image</Text>
                            </Box>
                        )}

                        <Image
                            src={src}
                            alt={`Attachment ${idx + 1} Fullscreen`}
                            maxH="90vh"
                            maxW="90vw"
                            objectFit="contain"
                            borderRadius="lg"
                            boxShadow="2xl"
                            onClick={(e) => e.stopPropagation()}
                            cursor="zoom-out"
                            onLoad={() => setImageLoaded(true)}
                            onError={() => setImageError(true)}
                            display={imageLoaded ? 'block' : 'none'}
                        />

                        {imageLoaded && (
                            <Box
                                position="absolute"
                                bottom={4}
                                left="50%"
                                transform="translateX(-50%)"
                                color="var(--gemboards-font-color)"
                                bg="var(--gemboards-secondary-color)"
                                px={4}
                                py={2}
                                borderRadius="md"
                                fontSize="sm"
                                textAlign="center"
                            >
                                {__("Press", "gemboards")} 
                                <strong>ESC</strong>{" "}
                                {__("or click outside to close", "gemboards")}
                            </Box>
                        )}
                    </Box>
                </Portal>
            )}
        </>
    );
};

export default ImageFullScreenPreview;
