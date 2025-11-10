import React, { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, Button, Separator, Text, Input, Checkbox } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { API, namespace } from '@ZBUtils/helper';
import { GoPencil, GoTrash } from 'react-icons/go';
import { RiArrowLeftSLine } from 'react-icons/ri';
import { IoMdClose } from 'react-icons/io';
import { availableColors } from './helper';
import { useFormikContext } from 'formik';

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
  const [labelTitle, setLabelTitle] = useState('');
  const [selectedColor, setSelectedColor] = useState(availableColors[0]);
  const [loading, setLoading] = useState(false);
  const { values, setFieldValue } = useFormikContext();

  const cardLabels = cardData?.labels || [];
  const boardLabels = currentBoard?.labels || [];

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

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setIsOpenForm(false);
      }
    };

    if (isOpen || isOpenForm) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, isOpenForm]);
  const saveLabel = async () => {
    if (!labelTitle.trim()) return;

    setLoading(true);
    try {
      const payload = {
        name: labelTitle,
        meta: {
          bg_color: selectedColor?.bg_color || availableColors[0].bg_color,
          text_color: selectedColor?.text_color || availableColors[0].text_color,
        },
      };

      if (editingLabel) {
        await API.put(`${namespace}zenboards_label/${editingLabel.id}`, payload);
      } else {
        await API.post(namespace + 'zenboards_label', payload);
      }

      setLabelTitle('');
      setSelectedColor(availableColors[0]);
      setEditingLabel(null);
      setIsOpenForm(false);
      setIsOpen(true);

      await fetchLabels();
    } catch (error) {
      console.error('Error saving label:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (labelId) => {
    try {
      await API.delete(`${namespace}zenboards_label/${labelId}?force=true`);
      setLabels(labels.filter((l) => l.id !== labelId));
    } catch (error) {
      console.error('Error deleting label:', error);
    }
  };

  const handleEditClick = (label) => {
    setEditingLabel(label);
    setLabelTitle(label.name);
    setSelectedColor({
      bg_color: label.meta?.bg_color || label.bg_color || '#f0f0f0',
      text_color: label.meta?.text_color || label.text_color || '#000000',
    });
    setIsOpenForm(true);
    setIsOpen(false);
  };

  const toSlugs = (val) => {
    if (Array.isArray(val)) return val.map(v => (typeof v === 'string' ? v : v?.slug)).filter(Boolean);
    return String(val || '').split(',').map(s => s.trim()).filter(Boolean);
  };

  const selectedSlugs = toSlugs(values.labels || cardLabels?.map(l => l.slug));
  const selectedLabelObjs = (labels?.length ? labels : boardLabels).filter(l => selectedSlugs.includes(l.slug));

  return (
    <>
      {/* Selected label */}
      <Flex gap="6px" wrap="wrap" mb="6px">
        {selectedLabelObjs.length > 0 && (
          selectedLabelObjs.map(l => (
            <Flex
              key={l.id}
              align="center"
              px="8px"
              py="2px"
              borderRadius="md"
              bg={l?.meta?.bg_color || l?.bg_color || '#f0f0f0'}
            >
              <Text fontSize="12px" fontWeight="500" color={l?.meta?.text_color || l?.text_color || '#000'}>
                {l.name}
              </Text>
            </Flex>
          ))
        )}
      </Flex>

      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="xs"
        bg="var(--zenboards-secondary-color)"
        fontSize="12px"
        fontWeight="500"
        color="#A2ADB9"
        lineHeight="16px"
        padding="8px 4px"
        flexGrow={1}
        justifyContent="flex-start"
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
          flexDirection="column"
          gap="8px"
          padding="4px"
          bg="#FFF"
          borderRadius="md"
          boxShadow="md"
          ref={dropdownRef}
        >
          <Flex flexDirection="column" gap="8px" maxH="200px" overflowY="auto" width="100%">
            {(labels && labels.length > 0 ? labels : boardLabels).length > 0 ? (
              (labels && labels.length > 0 ? labels : boardLabels).map((label) => {
                const isChecked = selectedSlugs.includes(label.slug);
                console.log(isChecked, label.slug, selectedSlugs);
                return (
                  <Checkbox.Root
                    key={label.id}
                    defaultChecked={isChecked}
                    onChange={(e) => {
                      const next = e.target.checked
                        ? Array.from(new Set([...selectedSlugs, label.slug]))
                        : selectedSlugs.filter(s => s !== label.slug);
                      setFieldValue('labels', next);
                    }}
                  >
                    <Checkbox.HiddenInput />
                    <Checkbox.Control />
                    <Checkbox.Label>
                    <Flex gap="4px">
                      <Flex
                        alignItems="center"
                        justifyContent="space-between"
                        bg={label.meta?.bg_color || label.bg_color || '#f0f0f0'}
                        p="6px"
                        borderRadius="4px"
                      >
                        <Text
                          fontSize="14px"
                          fontWeight="500"
                          color={label.meta?.text_color || label.text_color || '#000'}
                        >
                          {label.name}
                        </Text>
                      </Flex>

                      <Flex gap="4px">
                        <Button
                          size="xs"
                          variant="plain"
                          aria-label="Edit"
                          onClick={() => handleEditClick(label)}
                        >
                          <GoPencil />
                        </Button>
                        <Button
                          size="xs"
                          variant="plain"
                          aria-label="Delete"
                          colorScheme="red"
                          onClick={() => handleDelete(label.id)}
                        >
                          <GoTrash />
                        </Button>
                      </Flex>
                    </Flex>
                    </Checkbox.Label>
                  </Checkbox.Root>
                );
              })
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
              setEditingLabel(null);
              setLabelTitle('');
            }}
          >
            {__('Create New Label', 'zenboards')}
          </Button>
        </Flex>
      )}

      {isOpenForm && (
        <Flex
          width="300px"
          top="31%"
          left="160px"
          position="absolute"
          zIndex="9999"
          alignItems="flex-start"
          flexDirection="column"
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
                setEditingLabel(null);
              }}
            >
              <RiArrowLeftSLine />
            </Button>

            <Text color="#161A1D" fontSize="14px" fontWeight="500">
              {editingLabel ? __('Edit Label', 'zenboards') : __('Create Label', 'zenboards')}
            </Text>

            <Button
              variant="plain"
              padding={0}
              minWidth="auto"
              size="xs"
              onClick={() => {
                setIsOpenForm(false);
                setIsOpen(false);
                setEditingLabel(null);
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
            <Text fontSize="12px" fontWeight="500" color={selectedColor?.text_color}>
              {labelTitle || __('Label preview', 'zenboards')}
            </Text>
          </Box>

          {/* Label name */}
          <Box padding="16px 0" width="100%">
            <Text fontSize="14px" fontWeight="500" lineHeight="20px" marginBottom="5px">
              Title
            </Text>

            <Input
              placeholder={__('Enter label name', 'zenboards')}
              size="sm"
              value={labelTitle}
              onChange={(e) => setLabelTitle(e.target.value)}
            />
          </Box>

          <Separator width="100%" />

          {/* Colors */}
          <Box padding="16px 0">
            <Text fontSize="14px" fontWeight="500" lineHeight="20px" marginBottom="5px">
              Colors
            </Text>

            <Flex flexWrap="wrap" gap="4px" width="100%">
              {availableColors.map((color) => (
                <Box
                  key={color.id}
                  width="24px"
                  height="24px"
                  borderRadius="full"
                  bg={color.bg_color}
                  cursor="pointer"
                  border={selectedColor?.bg_color === color.bg_color ? '3px solid #000' : '1px solid #E2E8F0'}
                  onClick={() => setSelectedColor(color)}
                  _hover={{
                    transform: 'scale(1.1)',
                    transition: 'transform 0.2s',
                  }}
                />
              ))}
            </Flex>
          </Box>

          <Separator width="100%" />

          <Button colorPalette="blue" marginTop="16px" onClick={saveLabel} size="xs" isLoading={loading}>
            {editingLabel ? __('Update', 'zenboards') : __('Create', 'zenboards')}
          </Button>
        </Flex>
      )}
    </>
  );
};

export default Labels;
