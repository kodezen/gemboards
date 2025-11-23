import React, { useState } from 'react';
import {
    Box,
    Flex,
    Icon,
    Image,
    Portal,
    Text,
    Spinner,
} from '@chakra-ui/react';
import { FaRegFileAlt, FaFilePdf, FaFileWord, FaFileExcel, FaFileArchive } from 'react-icons/fa';
import { BsTrash } from 'react-icons/bs';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import { __ } from "@wordpress/i18n";
import { IoDownloadOutline } from 'react-icons/io5';

const getFileIcon = (fileType) => {
    if (fileType.includes('pdf')) return FaFilePdf;
    if (fileType.includes('word') || fileType.includes('doc')) return FaFileWord;
    if (fileType.includes('excel') || fileType.includes('sheet')) return FaFileExcel;
    if (fileType.includes('zip') || fileType.includes('rar')) return FaFileArchive;
    return FaRegFileAlt;
};

const getFileName = (url) => {
    if (!url) return 'Unknown file';
    const parts = url.split('/');
    return parts[parts.length - 1] || 'file';
};

const AttachmentViewer = ({ attachment, idx, onRemove }) => {
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);

    const fileUrl = attachment?.file_url || attachment?.url || attachment;
    const fileType = attachment?.file_type || '';
    const fileName = attachment?.file_name || getFileName(fileUrl);
    const isImage = fileType.includes('image/') ||
        /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(fileUrl);

    const openFullscreen = (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (isImage) {
            setIsFullscreen(true);
            setImageLoaded(false);
            setImageError(false);
        }
    };

    const closeFullscreen = (e) => {
        if (e) {
            e.stopPropagation();
            e.preventDefault();
        }
        setIsFullscreen(false);
    };

    const handleDownload = async (e) => {
        e.stopPropagation();
        e.preventDefault();

        try {
            const response = await fetch(fileUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Download failed:', error);
            window.open(fileUrl, '_blank');
        }
    };

    const handleRemove = (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (onRemove) {
            onRemove(attachment?.id);
        }
    };

    React.useEffect(() => {
        const handleEsc = (event) => {
            if (event.key === 'Escape') {
                setIsFullscreen(false);
            }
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

    return (
        <>
            <Flex
                alignItems="center" justifyContent="space-between" gap={2} width="100%" border="1px solid var(--zenboards-border-color)" padding="8px 10px" borderRadius="4px"
                onClick={isImage ? openFullscreen : handleDownload}
                cursor="pointer"
            >
                {isImage && (
                    <Flex
                        alignItems="center"
                        justifyContent="center"
                        gap="8px"
                    >
                        <Image
                            src={fileUrl}
                            alt={fileName}
                            width="40px"
                            height="40px"
                            objectFit="cover"
                            fallback={
                                <Flex
                                    alignItems="center"
                                    justifyContent="center"
                                    height="100%"
                                    color="gray.500"
                                >
                                    <Icon as={FaRegFileAlt} boxSize="40px" />
                                </Flex>
                            }
                        />

                        <Text
                            fontSize="12px"
                            textAlign="center"
                            noOfLines={2}
                            color="var(--zenboards-font-color)"
                            wordBreak="break-word"
                        >
                            {fileName}
                        </Text>
                    </Flex>
                )}

                {!isImage && (
                    <Flex
                        alignItems="center"
                        justifyContent="center"
                        gap="8px"
                        onClick={handleDownload}
                    >
                        <Icon
                            as={getFileIcon(fileType)}
                            boxSize="40px"
                            color="var(--zenboards-font-black)"
                        />
                        <Text
                            fontSize="12px"
                            textAlign="center"
                            noOfLines={2}
                            color="var(--zenboards-font-color)"
                            wordBreak="break-word"
                        >
                            {fileName}
                        </Text>
                    </Flex>
                )}

                <ZBMenu
                    variant="ghost"
                    btnStyles={{ height: "auto", minWidth: "auto", padding: "4px", border: "1px solid var(--zenboards-border-color)", bg: "#FFF" }}
                    items={[
                        {
                            label: __("Download", "zenboards"),
                            value: "download",
                            icon: <IoDownloadOutline />,
                            onClick: () => handleDownload(),
                        },
                        {
                            label: __('Remove', 'zenboards'),
                            value: 'remove',
                            icon: <BsTrash />,
                            styles: {
                                color: 'fg.error',
                                _hover: {
                                    bg: 'bg.error',
                                    color: 'fg.error',
                                },
                            },
                            onClick: () => handleRemove(),
                        },
                    ]}
                />
            </Flex>

            {isFullscreen && isImage && (
                <Portal>
                    <Box
                        position="fixed"
                        top={0}
                        left={0}
                        width="100vw"
                        height="100vh"
                        bg="rgba(0, 0, 0, 0.85)"
                        zIndex={9999}
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        onClick={closeFullscreen}
                    >

                        {!imageLoaded && !imageError && (
                            <Box
                                position="absolute"
                                display="flex"
                                flexDirection="column"
                                alignItems="center"
                                gap={4}
                                color="white"
                                pointerEvents="none"
                            >
                                <Spinner size="xl" />
                                <Text>Loading image...</Text>
                            </Box>
                        )}

                        {imageError && (
                            <Box color="white" textAlign="center" p={4} pointerEvents="none">
                                <Text fontSize="xl" mb={2}>😞</Text>
                                <Text>Failed to load image</Text>
                            </Box>
                        )}

                        <Image
                            src={fileUrl}
                            alt={fileName}
                            maxH="90vh"
                            maxW="90vw"
                            objectFit="contain"
                            borderRadius="lg"
                            boxShadow="2xl"
                            onClick={(e) => e.stopPropagation()}
                            cursor="default"
                            onLoad={() => setImageLoaded(true)}
                            onError={() => setImageError(true)}
                            display={imageLoaded ? 'block' : 'none'}
                        />

                        {imageLoaded && (
                            <>
                                <Box
                                    position="absolute"
                                    bottom={4}
                                    left="50%"
                                    transform="translateX(-50%)"
                                >
                                    <Text color="white" bg="rgba(0, 0, 0, 0.6)" px={4} py={2} borderRadius="md" fontSize="sm" textAlign="center" pointerEvents="none">
                                        Press <strong>ESC</strong> or click outside to close
                                    </Text>
                                </Box>
                            </>
                        )}
                    </Box>
                </Portal>
            )}
        </>
    );
};

export default AttachmentViewer;
