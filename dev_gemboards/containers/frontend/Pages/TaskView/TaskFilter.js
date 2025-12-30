import React, { useEffect, useMemo, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import {
  Flex,
  Input,
  Text,
  Dialog,
  Portal,
  Box,
  Icon,
  Checkbox,
} from '@chakra-ui/react';
import Dropdown from '@GemBoardsComponents/Dropdown';
import { CiSearch } from "react-icons/ci";
import { current_user_id, generateSlug } from '@GemBoardsUtils/helper';
import { Formik, Form } from 'formik';
import MarketingTag from '@GemBoardsComponents/MarketingTag';
import { FiUsers } from 'react-icons/fi';
import { RiArrowDownSLine, RiArrowRightSLine } from 'react-icons/ri';

const DEBOUNCE_MS = 250;

const TaskFilter = ({
  open,
  onClose,
  members = [],
  columns = [],
  onApply = () => { },
}) => {
  const [searchText, setSearchText] = useState('');
  const [stage, setStage] = useState('');
  const [assignedToMe, setAssignedToMe] = useState(false);
  const [notAssigned, setNotAssigned] = useState(false);
  const [selectedAssignees, setSelectedAssignees] = useState([]);

  const comingSoonOption = [
    {
      label: __('Coming Soon', 'gemboards'),
      value: "coming-soon",
    }
  ];

  const assigneeOptions = useMemo(() => {
    return (members || []).map(m => ({
      value: String(m.id),
      label: m.name || `User ${m.id}`,
    }));
  }, [members]);

  const stageOptions = useMemo(() => {
    return (columns || []).map(c => ({
      value: String(c.slug || generateSlug(c.title || '')),
      label: c.title || 'Stage',
    }));
  }, [columns]);

  const computeAssigneeIds = () => {
    const base = Array.isArray(selectedAssignees) ? selectedAssignees.map(String) : [];
    if (assignedToMe && current_user_id) base.push(String(current_user_id));
    if (notAssigned) base.push('not-assigned');
    return Array.from(new Set(base.filter(Boolean)));
  };

  const debouncedTimer = useRef(null);
  const firstRun = useRef(true);

  useEffect(() => {
    if (firstRun.current) { firstRun.current = false; return; }
    if (debouncedTimer.current) clearTimeout(debouncedTimer.current);
    debouncedTimer.current = setTimeout(() => {
      onApply({
        search: searchText || '',
        stage: stage || '',
        assignee_ids: computeAssigneeIds(),
      });
    }, DEBOUNCE_MS);
    return () => {
      if (debouncedTimer.current) clearTimeout(debouncedTimer.current);
    };
  }, [searchText, stage, assignedToMe, notAssigned, selectedAssignees]);

  const toggleAssignedToMe = () => setAssignedToMe(v => !v);
  const toggleNotAssigned = () => setNotAssigned(v => !v);

  const handleAssigneeDropdownChange = (idsOrSingle) => {
    const arr = Array.isArray(idsOrSingle) ? idsOrSingle : (idsOrSingle ? [idsOrSingle] : []);
    setSelectedAssignees(arr.map(String));
  };

  const [filterItem, setFilterItem] = useState(() => {
    const raw = localStorage.getItem('zb_filtered');
    return raw ? JSON.parse(raw) : {};
  });

  const toggleFilterItem = (key) => {
    setFilterItem((prev) => {
      const next = { ...(prev || {}), [key]: !prev?.[key] };
      if (typeof window !== 'undefined') localStorage.setItem('zb_filtered', JSON.stringify(next));
      return next;
    });
  };

  return (
    <Dialog.Root lazyMount open={open} onOpenChange={onClose} size="sm">
      <Portal>
        <Dialog.Positioner>
          <Dialog.Content
            style={{
              position: "fixed",
              top: "154px",
              right: "24px",
              left: "auto",
              transform: "none",
              margin: 0,
              width: "320px",
            }}
          >
            <Dialog.Header p="12px 16px 0 16px">
              <Dialog.Title fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--gemboards-font-black)">{__('Filter', 'gemboards')}</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body p={0}>
              <Formik
                initialValues={{
                  filters: {
                    assignee_dropdown: selectedAssignees,
                    stage: stage || '',
                  },
                }}
                enableReinitialize
                onSubmit={() => { }}
              >
                <Form>
                  <Flex flexDirection="column" alignItems="center" width="100%">
                    <Box
                      border="1px solid var(--gemboards-border-color)"
                      display="flex"
                      alignItems="center"
                      borderRadius="4px"
                      width="calc(100% - 32px)"
                      m={4}
                    >
                      <Icon as={CiSearch} ml={3} />
                      <Input
                        placeholder={__('Search cards, members, and more...', 'gemboards')}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            onApply({
                              search: e.currentTarget.value || '',
                              stage: stage || '',
                              assignee_ids: computeAssigneeIds(),
                            });
                          }
                        }}
                        bg="white"
                        border="none"
                        _focus={{
                          outline: "none",
                        }}
                        width="360px"
                        height="36px"
                      />
                    </Box>

                    <Flex flexDirection="column" alignItems="flex-start" width="100%">
                      <Flex
                        p="12px 16px"
                        width="100%"
                        bg="#FFF"
                        borderTop="1px solid var(--gemboards-border-color)"
                        alignItems="center"
                        gap="6px"
                        // onClick={() => toggleFilterItem('assignee')}
                        cursor="pointer"
                      >
                        <Icon as={filterItem?.assignee ? RiArrowDownSLine : RiArrowRightSLine} boxSize="16px" />
                        <Text color="var(--gemboards-font-black)" fontSize="14px" fontWeight="500" lineHeight="20px">
                          {__('Assignee', 'gemboards')}
                        </Text>
                      </Flex>

                      {/* {filterItem?.assignee && ( */}
                        <Flex flexDirection="column" alignItems="flex-start" gap="16px" width="100%" p={4} bg="var(--gemboards-secondary-color)">
                          <Checkbox.Root size="sm" colorPalette="blue" isChecked={notAssigned} onChange={toggleNotAssigned}>
                            <Checkbox.HiddenInput />
                            <Checkbox.Control />
                            <Checkbox.Label display="flex" gap="8px" alignItems="center" fontSize="16px" fontWeight="500">
                              <Box bg="var(--gemboards-border-color)" borderRadius="50%" p="5px">
                                <Icon as={FiUsers} boxSize="14px" />
                              </Box>
                              <Text color="var(--gemboards-font-color)" fontSize="14px" fontWeight="400">
                                {__('No assignee', 'gemboards')}
                              </Text>
                            </Checkbox.Label>
                          </Checkbox.Root>

                          <Checkbox.Root size="sm" colorPalette="blue" isChecked={assignedToMe} onChange={toggleAssignedToMe}>
                            <Checkbox.HiddenInput />
                            <Checkbox.Control />
                            <Checkbox.Label display="flex" gap="8px" alignItems="center" fontSize="16px" fontWeight="500">
                              {/* <Avatar.Root size="xs" boxSize="24px">
                              <Avatar.Fallback name={__('Assigned to me', 'gemboards')} />
                            </Avatar.Root> */}
                              <Box bg="var(--gemboards-border-color)" borderRadius="50%" p="5px">
                                <Icon as={FiUsers} boxSize="14px" />
                              </Box>
                              <Text color="var(--gemboards-font-color)" fontSize="14px" fontWeight="400">
                                {__('Assigned to me', 'gemboards')}
                              </Text>
                            </Checkbox.Label>
                          </Checkbox.Root>

                          {/* <Checkbox.Root size="sm" colorPalette="blue" width="100%">
                            <Checkbox.HiddenInput />
                            <Checkbox.Control />
                            <Checkbox.Label width="100%">
                              <Dropdown
                                width="100%"
                                name="filters.assignee_dropdown"
                                options={assigneeOptions}
                                isMulti
                                showClear
                                onChange={handleAssigneeDropdownChange}
                              />
                            </Checkbox.Label>
                          </Checkbox.Root> */}
                        </Flex>
                      {/* )} */}
                    </Flex>

                    {/* <Flex
                      p="12px 16px"
                      width="100%"
                      bg="#FFF"
                      alignItems="center"
                      gap="6px"
                      onClick={() => toggleFilterItem('creator')}
                      cursor="pointer"
                    >
                      <Icon as={filterItem?.creator ? RiArrowDownSLine : RiArrowRightSLine} boxSize="16px" />
                      <Text color="var(--gemboards-font-black)" fontSize="14px" fontWeight="500">
                        {__('Filter by creator', 'gemboards')}
                      </Text>
                    </Flex>

                    {filterItem?.creator && (
                      <Box bg="var(--gemboards-secondary-color)" width="100%">
                        <Dropdown
                          width="calc(100% - 32px)"
                          m={4}
                          name="filters.stage"
                          options={comingSoonOption}
                          // options={stageOptions}
                          isMulti={false}
                          showClear
                          _defaultValue={stage || undefined}
                          onChange={(value) => setStage(value || '')}
                        />
                      </Box>
                    )} */}

                    {/* <Box
                      p="12px 16px"
                      width="100%"
                      bg="var(--gemboards-secondary-color)"
                      borderBottom="1px solid var(--gemboards-border-color)"
                      borderTop="1px solid var(--gemboards-border-color)"
                    >
                      <Text color="var(--gemboards-font-black)" fontSize="14px" fontWeight="500">
                        {__('Stage', 'gemboards')} <MarketingTag tag={__('Coming Soon', 'gemboards')} />
                      </Text>
                    </Box>

                    <Dropdown
                      width="calc(100% - 32px)"
                      m={4}
                      name="filters.stage"
                      options={comingSoonOption}
                      // options={stageOptions}
                      isMulti={false}
                      showClear
                      _defaultValue={stage || undefined}
                      onChange={(value) => setStage(value || '')}
                    />

                    <Box
                      p="12px 16px"
                      width="100%"
                      bg="var(--gemboards-secondary-color)"
                      borderBottom="1px solid var(--gemboards-border-color)"
                      borderTop="1px solid var(--gemboards-border-color)"
                    >
                      <Text color="var(--gemboards-font-black)" fontSize="14px" fontWeight="500">
                        {__('Status', 'gemboards')} <MarketingTag tag={__('Coming Soon', 'gemboards')} />
                      </Text>
                    </Box>

                    <Dropdown
                      width="calc(100% - 32px)"
                      m={4}
                      name="filters.stage"
                      options={comingSoonOption}
                      isMulti={false}
                      showClear
                      _defaultValue={stage || undefined}
                      onChange={(value) => setStage(value || '')}
                    />

                    <Box
                      p="12px 16px"
                      width="100%"
                      bg="var(--gemboards-secondary-color)"
                      borderBottom="1px solid var(--gemboards-border-color)"
                      borderTop="1px solid var(--gemboards-border-color)"
                    >
                      <Text color="var(--gemboards-font-black)" fontSize="14px" fontWeight="500">
                        {__('Label', 'gemboards')} <MarketingTag tag={__('Coming Soon', 'gemboards')} />
                      </Text>
                    </Box>

                    <Dropdown
                      width="calc(100% - 32px)"
                      m={4}
                      name="filters.stage"
                      options={comingSoonOption}
                      isMulti={false}
                      showClear
                      _defaultValue={stage || undefined}
                      onChange={(value) => setStage(value || '')}
                    />

                    <Box
                      p="12px 16px"
                      width="100%"
                      bg="var(--gemboards-secondary-color)"
                      borderBottom="1px solid var(--gemboards-border-color)"
                      borderTop="1px solid var(--gemboards-border-color)"
                    >
                      <Text color="var(--gemboards-font-black)" fontSize="14px" fontWeight="500">
                        {__('Priority', 'gemboards')} <MarketingTag tag={__('Coming Soon', 'gemboards')} />
                      </Text>
                    </Box>

                    <Dropdown
                      width="calc(100% - 32px)"
                      m={4}
                      name="filters.stage"
                      options={comingSoonOption}
                      isMulti={false}
                      showClear
                      _defaultValue={stage || undefined}
                      onChange={(value) => setStage(value || '')}
                    /> */}
                  </Flex>
                </Form>
              </Formik>
            </Dialog.Body>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root >
  );
};

export default TaskFilter;
