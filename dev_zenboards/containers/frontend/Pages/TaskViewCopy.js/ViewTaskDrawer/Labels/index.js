import React, { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, Button, IconButton, Separator, Text, Input } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { API, namespace } from '@ZBUtils/helper';
import { GoPencil, GoTrash } from 'react-icons/go';
import { RiArrowLeftSLine } from 'react-icons/ri';
import { IoMdClose } from 'react-icons/io';
import { availableColors } from './helper';

const Labels = ({ cardData = {} }) => {
  const dispatch = useDispatch();
  const boards = useSelector((state) => state.boards);
  const currentBoard = boards.data.find((board) => board.board_id === cardData?.board_id);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenForm, setIsOpenForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);
  const [labels, setLabels] = useState([]);
  const [editingLabel, setEditingLabel] = useState(null);
  const [newLabelName, setNewLabelName] = useState('');
  const [selectedColor, setSelectedColor] = useState(availableColors[0]);
  const [labelTitle, setLabelTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const cardLabels = cardData?.labels || [];
  const boardLabels = currentBoard?.labels || [];

  const createLabel = async () => {
    if (!labelTitle || !labelTitle.trim()) {
      console.warn('Label title is empty, aborting create.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: labelTitle,
        meta: {
          bg_color: selectedColor?.bg_color || availableColors[0].bg_color,
          text_color: selectedColor?.text_color || availableColors[0].text_color,
        }
      };

      const response = await API.post(namespace + 'zenboards_label', payload);

      if (response && response.data) {
        setSelectedColor(availableColors[15] || availableColors[0]);
        setLabelTitle('');
        setIsOpenForm(false);
        setIsOpen(true);
      }
    } catch (error) {
      console.error('Error creating label:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchLabels = async () => {
    try {
      const response = await API.get(namespace + 'zenboards_label');
      const labelData = Array.isArray(response) ? response : response?.data || [];
      setLabels(labelData);
    } catch (error) {
      console.error('Error fetching labels:', error);
    }
  };

  useEffect(() => {
    fetchLabels();
  }, []);

  const handleUpdate = async (label) => {
    if (!newLabelName.trim()) return;
    try {
      await API.put(`${namespace}zenboards_label/${label.id}`, {
        name: newLabelName,
        meta: {
          bg_color: label.meta?.bg_color || '#ffffff',
          text_color: label.meta?.text_color || '#000000'
        }
      });
      setEditingLabel(null);
      setNewLabelName('');
      await fetchLabels();
    } catch (error) {
      console.error('Error updating label:', error);
    }
  };

  const handleDelete = async (labelId) => {
    try {
      await API.delete(`${namespace}zenboards_label/${labelId}?force=true`);
      setLabels(labels.filter(l => l.id !== labelId));
    } catch (error) {
      console.error('Error deleting label:', error);
    }
  };

  return (
    <>
      {/* Selected label */}
      <Box
        // key={label.id}
        // bg={label.bg_color}
        // color={label.text_color}
        borderRadius="md"
        padding="2px 8px"
        fontSize="12px"
        fontWeight="500"
        cursor="pointer"
      // onClick={() => setIsOpen(!isOpen)}
      >
        {/* {label?.name} */}
      </Box>

      <Button
        onClick={() => {
          setIsOpen(!isOpen)
        }}
        size="xs"
        bg="var(--zenboards-secondary-color)"
        fontSize="12px"
        fontWeight="500"
        color="#A2ADB9"
        lineHeight="16px"
        padding="8px 4px"
        flexGrow={1}
        cursor="pointer"
      >
        {__('Add label', 'zenboards')}
      </Button>

      {isOpen && (
        <Flex
          width="300px"
          top="24%"
          left="160px"
          position="absolute"
          zIndex="9999"
          alignItems="center"
          flexDirection='column'
          gap="8px"
          padding="4px"
          bg="#FFF"
          borderRadius="md"
          boxShadow="md"
          ref={dropdownRef}
        >
          <Flex flexDirection="column" gap="8px" maxH="200px" overflowY="auto" width="100%">
            {labels && labels.length > 0 ? (
              labels.map((label) => (
                <Flex
                  key={label.id}
                  alignItems="center"
                  justifyContent="space-between"
                  bg={label.meta?.bg_color || '#f0f0f0'}
                  p="6px"
                  borderRadius="4px"
                >
                  {editingLabel === label.id ? (
                    <Flex width="100%" alignItems="center" gap="4px">
                      <Input
                        size="xs"
                        value={newLabelName}
                        onChange={(e) => setNewLabelName(e.target.value)}
                        placeholder="New label name"
                      />
                      <Button
                        size="xs"
                        colorScheme="blue"
                        onClick={() => handleUpdate(label)}
                      >
                        {__('Save', 'zenboards')}
                      </Button>
                      <Button
                        size="xs"
                        colorScheme="gray"
                        onClick={() => {
                          setEditingLabel(null);
                          setNewLabelName('');
                        }}
                      >
                        {__('Cancel', 'zenboards')}
                      </Button>
                    </Flex>
                  ) : (
                    <>
                      <Text
                        fontSize="14px"
                        fontWeight="500"
                        color={label.meta?.text_color || '#000'}
                      >
                        {label.name}
                      </Text>
                      <Flex gap="4px">
                        <IconButton
                          size="xs"
                          aria-label="Edit"
                          icon={<GoPencil />}
                          onClick={() => {
                            setEditingLabel(label.id);
                            setNewLabelName(label.name);
                          }}
                        />
                        <IconButton
                          size="xs"
                          aria-label="Delete"
                          icon={<GoTrash />}
                          colorScheme="red"
                          onClick={() => handleDelete(label.id)}
                        />
                      </Flex>
                    </>
                  )}
                </Flex>
              ))
            ) : (
              <Text fontSize="12px" color="gray.500">
                No labels found
              </Text>
            )}
          </Flex>

          <Separator width="100%" />

          <Button
            w="full"
            colorPalette="blue"
            size="xs"
            onClick={() => {
              setIsOpenForm(true);
              setIsOpen(false);
            }}
          >
            {__('Create New Label', 'zenboards')}
          </Button>
        </Flex>
      )}

      {isOpenForm && (
        <>
          <Flex
            width="300px"
            top="24%"
            left="160px"
            position="absolute"
            zIndex="9999"
            alignItems="flex-start"
            flexDirection='column'
            padding="16px"
            bg="#FFF"
            borderRadius="md"
            boxShadow="md"
            ref={dropdownRef}
          >
            <Flex justifyContent="space-between" alignItems="center" width="100%" borderBottomWidth="1px" marginBottom="16px" paddingBottom="4px">
              <Button
                variant="plain"
                padding={0}
                minWidth="auto"
                size="xs"
                onClick={() => {
                  setIsOpenForm(false);
                  setIsOpen(true);
                }}
              >
                <RiArrowLeftSLine />
              </Button>

              <Text color="#161A1D" fontSize="14px" fontWeight="500">
                {__('Create Label', 'zenboards')}
              </Text>

              <Button
                variant="plain"
                padding={0}
                minWidth="auto"
                size="xs"
                onClick={() => {
                  setIsOpenForm(false);
                  setIsOpen(false);
                }}
              >
                <IoMdClose />
              </Button>
            </Flex>

            <Box
              flex="1"
              h="32px"
              borderRadius="md"
              bg={selectedColor?.bg_color}
              display="flex"
              alignItems="center"
              padding="4px 8px"
              width="100%"
            >
              <Text
                fontSize="12px"
                fontWeight="500"
                color={selectedColor?.text_color}
              >
                {labelTitle || __('Label preview', 'zenboards')}
              </Text>
            </Box>

            <Box padding="16px 0" width="100%">
              <Text fontSize="14px" fontWeight="500" lineHeight="20px" marginBottom="5px">Title</Text>

              <Input
                placeholder={__('Enter label name', 'zenboards')}
                size="sm"
                value={labelTitle}
                onChange={(e) => setLabelTitle(e.target.value)}
              />
            </Box>

            <Separator width="100%" />

            <Box padding="16px 0">
              <Text fontSize="14px" fontWeight="500" lineHeight="20px" marginBottom="5px">Colors</Text>

              <Flex flexWrap='wrap' gap="4px" width="100%">
                {availableColors.map(color => (
                  <Box
                    key={color.id}
                    width="24px"
                    height="24px"
                    borderRadius="full"
                    bg={color?.bg_color}
                    cursor="pointer"
                    border={selectedColor?.id === color.id ? "3px solid #000" : "1px solid #E2E8F0"}
                    onClick={() => setSelectedColor(color)}
                    _hover={{
                      transform: "scale(1.1)",
                      transition: "transform 0.2s"
                    }}
                  />
                ))}
              </Flex>
            </Box>

            <Separator width="100%" />

            <Button
              colorPalette="blue"
              marginTop="16px"
              onClick={createLabel}
              size="xs"
            >
              {__('Create', 'zenboards')}
            </Button>
          </Flex>
        </>
      )}
    </>
  );
};

export default Labels;
