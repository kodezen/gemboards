import React, { useEffect, useRef, useState, useCallback } from 'react';
import { __ } from '@wordpress/i18n';
import {
  Box,
  Flex,
  Button,
  Separator,
  Text,
  Input,
  Checkbox,
  Icon,
} from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { API, namespace } from '@ZBUtils/helper';
import { GoPencil, GoTrash } from 'react-icons/go';
import { RiArrowLeftSLine } from 'react-icons/ri';
import { IoMdClose } from 'react-icons/io';
import { availableColors } from './helper';
import { useFormikContext } from 'formik';

const Labels = ({ cardData = {} }) => {
  const dispatch = useDispatch();
  const { data: boards } = useSelector((state) => state.boards);
  const currentBoard = boards.find((b) => b.board_id === cardData?.board_id);

  const [labels, setLabels] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingLabel, setEditingLabel] = useState(null);
  const [labelTitle, setLabelTitle] = useState('');
  const [selectedColor, setSelectedColor] = useState(availableColors[0]);
  const [loading, setLoading] = useState(false);

  const { values, setFieldValue, isSubmitting } = useFormikContext();
  const dropdownRef = useRef(null);
  const boardLabels = currentBoard?.labels || [];

  const fetchLabels = useCallback(async () => {
    try {
      const res = await API.get(`${namespace}zenboards_label`);
      const labelData = Array.isArray(res) ? res : res?.data || [];
      setLabels(labelData);
    } catch (e) {
      console.error('Error fetching labels:', e);
    }
  }, []);

  useEffect(() => {
    fetchLabels();
  }, [fetchLabels]);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
        setIsFormOpen(false);
      }
    };
    if (isOpen || isFormOpen) document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isOpen, isFormOpen]);

  const handleSave = async () => {
    if (!labelTitle.trim()) return;

    setLoading(true);
    const payload = {
      name: labelTitle,
      meta: {
        bg_color: selectedColor.bg_color,
        text_color: selectedColor.text_color,
      },
    };

    try {
      if (editingLabel) {
        await API.put(`${namespace}zenboards_label/${editingLabel.id}`, payload);
      } else {
        await API.post(`${namespace}zenboards_label`, payload);
      }
      await fetchLabels();
      resetFormState();
      setIsOpen(true);
    } catch (e) {
      console.error('Error saving label:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`${namespace}zenboards_label/${id}?force=true`);
      setLabels((prev) => prev.filter((l) => l.id !== id));
    } catch (e) {
      console.error('Error deleting label:', e);
    }
  };

  const handleEdit = (label) => {
    setEditingLabel(label);
    setLabelTitle(label.name);
    setSelectedColor({
      bg_color: label.meta?.bg_color || label.bg_color || '#f0f0f0',
      text_color: label.meta?.text_color || label.text_color || '#000000',
    });
    setIsFormOpen(true);
    setIsOpen(false);
  };

  const toggleLabel = (checked, label) => {
    const current = Array.isArray(values.labels) ? values.labels : [];

    const normalized = current
      .filter(l => l && typeof l === 'object' && l.id)
      .map(l => ({
        id: l.id,
        name: l.name,
        slug: l.slug,
        meta: l.meta || {},
        bg_color: l.bg_color,
        text_color: l.text_color,
      }));

    const exists = normalized.some(l => Number(l.id) === Number(label.id));

    const updated = checked
      ? exists
        ? normalized
        : [...normalized, label]
      : normalized.filter(l => Number(l.id) !== Number(label.id));

    setFieldValue('labels', updated);
  };

  const resetFormState = () => {
    setLabelTitle('');
    setSelectedColor(availableColors[0]);
    setEditingLabel(null);
    setIsFormOpen(false);
  };

  const mergedLabels = labels.length ? labels : boardLabels;
  const selectedLabels = values.labels || [];

  return (
    <Flex wrap="wrap" gap="6px">
      {selectedLabels.map((l) => (
        <Button
          onClick={() => {
            setIsOpen((o) => !o);
            setIsFormOpen(false);
          }}
          size="xs"
          color={l?.meta?.text_color || l?.text_color || '#000'}
          bg={l?.meta?.bg_color || l?.bg_color || '#f0f0f0'}
          key={l?.id}
          fontSize="12px"
          fontWeight="500"
          padding="4px 8px"
          lineHeight="16px"
          height="auto"
          justifyContent="flex-start"
        >
          {l?.name}
        </Button>
      ))}

      {/* Trigger Button */}
      <Button
        onClick={() => {
          setIsOpen((o) => !o);
          setIsFormOpen(false);
        }}
        size="xs"
        bg="var(--zenboards-secondary-color)"
        color="#A2ADB9"
        fontSize="12px"
        fontWeight="500"
        padding="4px 8px"
        lineHeight="16px"
        height="auto"
        justifyContent="flex-start"
      >
        {__('Add label', 'zenboards')}
      </Button>

      {/* Label Dropdown */}
      {isOpen && (
        <Flex
          ref={dropdownRef}
          position="absolute"
          top="32%"
          left="160px"
          width="300px"
          bg="#FFF"
          borderRadius="md"
          boxShadow="md"
          flexDir="column"
          gap="8px"
          p="4px"
          zIndex="1000"
        >
          <Flex flexDir="column" gap="8px" maxH="200px" overflowY="auto" width="100%"
            css={{
              '&::-webkit-scrollbar': {
                width: '4px',
              },
              '&::-webkit-scrollbar-track': {
                width: '6px',
              },
              '&::-webkit-scrollbar-thumb': {
                background: "gray.600",
                borderRadius: '24px',
              },
            }}
          >
            {mergedLabels.length ? (
              mergedLabels.map((label) => {
                const isChecked = selectedLabels.some(
                  (l) => Number(l?.id) === Number(label?.id)
                );
                return (
                  <Checkbox.Root
                    key={label.id}
                    checked={isChecked}
                    onChange={(e) =>
                      toggleLabel(e.target.checked, label)
                    }
                    disabled={
                      isSubmitting
                    }
                    size="sm"
                    colorPalette="blue"

                  >
                    <Checkbox.HiddenInput />
                    <Checkbox.Control />
                    <Checkbox.Label width="100%">
                      <Flex justify="space-between" align="center" gap="4px" width="100%">
                        <Text
                          fontSize="12px"
                          fontWeight="500"
                          color={label.meta?.text_color || label.text_color}
                          align="center"
                          padding="4px 8px"
                          borderRadius="4px"
                          lineHeight="20px"
                          bg={label.meta?.bg_color || label.bg_color}
                        >
                          {label.name}
                        </Text>

                        <Flex gap="4px">
                          <Button
                            size="xs"
                            variant="plain"
                            onClick={() => handleEdit(label)}
                            border="1px solid var(--zenboards-border-color)"
                            padding="4px"
                            height="24px"
                            minWidth="24px"
                          >
                            <Icon as={GoPencil} color="var(--zenboards-font-black)" boxSize="16px" />
                          </Button>
                          <Button
                            size="xs"
                            variant="plain"
                            onClick={() => handleDelete(label.id)}
                            border="1px solid var(--zenboards-border-color)"
                            padding="4px"
                            height="24px"
                            minWidth="24px"
                          >
                            <Icon as={GoTrash} color="var(--zenboards-font-black)" boxSize="16px" />
                          </Button>
                        </Flex>
                      </Flex>
                    </Checkbox.Label>
                  </Checkbox.Root>
                );
              })
            ) : (
              <Text fontSize="12px" color="gray.500">
                {__('No labels found', 'zenboards')}
              </Text>
            )}
          </Flex>

          <Separator />

          <Button
            w="full"
            size="xs"
            colorPalette="blue"
            onClick={() => {
              setIsFormOpen(true);
              setIsOpen(false);
              setEditingLabel(null);
              setLabelTitle('');
            }}
          >
            {__('Create New Label', 'zenboards')}
          </Button>
        </Flex>
      )}

      {/* Create/Edit Label Form */}
      {isFormOpen && (
        <Flex
          ref={dropdownRef}
          position="absolute"
          top="32%"
          left="160px"
          width="300px"
          bg="#FFF"
          borderRadius="md"
          boxShadow="md"
          flexDir="column"
          p="16px"
          zIndex="1000"
        >
          <Flex
            justify="space-between"
            align="center"
            borderBottomWidth="1px"
            mb="16px"
            pb="4px"
          >
            <Button
              variant="plain"
              size="xs"
              onClick={() => {
                resetFormState();
                setIsOpen(true);
              }}
            >
              <RiArrowLeftSLine />
            </Button>

            <Text fontSize="14px" fontWeight="500">
              {editingLabel ? __('Edit Label', 'zenboards') : __('Create Label', 'zenboards')}
            </Text>

            <Button
              variant="plain"
              size="xs"
              onClick={() => {
                resetFormState();
                setIsOpen(false);
              }}
            >
              <IoMdClose />
            </Button>
          </Flex>

          {/* Preview */}
          <Box
            bg={selectedColor.bg_color}
            borderRadius="md"
            px="8px"
            py="4px"
            mb="16px"
          >
            <Text fontSize="12px" color={selectedColor.text_color}>
              {labelTitle || __('Label preview', 'zenboards')}
            </Text>
          </Box>

          {/* Title Input */}
          <Box mb="16px">
            <Text fontSize="14px" fontWeight="500" mb="5px">
              {__('Title', 'zenboards')}
            </Text>
            <Input
              size="sm"
              value={labelTitle}
              onChange={(e) => setLabelTitle(e.target.value)}
              placeholder={__('Enter label name', 'zenboards')}
            />
          </Box>

          {/* Colors */}
          <Box>
            <Text fontSize="14px" fontWeight="500" mb="5px">
              {__('Colors', 'zenboards')}
            </Text>
            <Flex wrap="wrap" gap="4px">
              {availableColors.map((color) => (
                <Box
                  key={color.id}
                  w="24px"
                  h="24px"
                  borderRadius="full"
                  cursor="pointer"
                  bg={color.bg_color}
                  border={
                    selectedColor.bg_color === color.bg_color
                      ? '3px solid #000'
                      : '1px solid #E2E8F0'
                  }
                  onClick={() => setSelectedColor(color)}
                  _hover={{ transform: 'scale(1.1)', transition: '0.2s' }}
                />
              ))}
            </Flex>
          </Box>

          <Separator my="16px" />

          <Button
            size="xs"
            colorPalette="blue"
            onClick={handleSave}
            isLoading={loading}
          >
            {editingLabel ? __('Update', 'zenboards') : __('Create', 'zenboards')}
          </Button>
        </Flex>
      )}
    </Flex>
  );
};

export default Labels;
