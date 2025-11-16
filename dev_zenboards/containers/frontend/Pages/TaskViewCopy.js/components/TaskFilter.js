import React, { useEffect, useMemo, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import {
  AvatarFallback,
  AvatarRoot,
  CheckboxHiddenInput,
  CheckboxControl,
  CheckboxLabel,
  CheckboxRoot,
  Flex,
  Input,
  InputGroup,
  Text,
  Dialog,
  Portal,
  CloseButton,
} from '@chakra-ui/react';
import Dropdown from '@ZBComponents/Dropdown';
import { CiSearch } from "react-icons/ci";
import { current_user_id, generateSlug } from '@ZBUtils/helper';
import { Formik, Form } from 'formik';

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

  return (
    <Dialog.Root lazyMount open={open} onOpenChange={onClose}>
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
            }}
          >
            <Dialog.Header p="24px 24px 0 24px">
              <Dialog.Title fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)">{__('Filter', 'zenboards')}</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body p={6}>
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
                  <Flex flexDirection="column" alignItems="center" width="100%" gap="24px">
                    <InputGroup flex="1" startElement={<CiSearch />}>
                      <Input
                        placeholder={__('Search cards, members, and more...', 'zenboards')}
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
                      />
                    </InputGroup>

                    <Flex flexDirection="column" alignItems="flex-start" gap="12px" width="100%">
                      <Text color="gray.700" fontSize="16px" fontWeight="600">
                        {__('Assignee', 'zenboards')}
                      </Text>

                      <Flex flexDirection="column" alignItems="flex-start" gap="8px" width="100%">
                        {/* {checkboxItems.map((item) => (
                    <CheckboxRoot key={item.id}>
                        <CheckboxHiddenInput />
                        <CheckboxControl />
                        <CheckboxLabel display="flex" gap="8px" alignItems="center" fontSize="16px" fontWeight="500">
                            <AvatarRoot size="xs">
                                <AvatarFallback name={item.name} />
                                <AvatarImage src={item.avatar} />
                            </AvatarRoot>
                            {item.label}
                        </CheckboxLabel>
                    </CheckboxRoot>
                ))} */}
                        <CheckboxRoot isChecked={notAssigned} onChange={toggleNotAssigned}>
                          <CheckboxHiddenInput />
                          <CheckboxControl />
                          <CheckboxLabel display="flex" gap="8px" alignItems="center" fontSize="16px" fontWeight="500">
                            <AvatarRoot size="xs">
                              <AvatarFallback name={__('No assignee', 'zenboards')} />
                            </AvatarRoot>
                            {__('No assignee', 'zenboards')}
                          </CheckboxLabel>
                        </CheckboxRoot>

                        <CheckboxRoot isChecked={assignedToMe} onChange={toggleAssignedToMe}>
                          <CheckboxHiddenInput />
                          <CheckboxControl />
                          <CheckboxLabel display="flex" gap="8px" alignItems="center" fontSize="16px" fontWeight="500">
                            <AvatarRoot size="xs">
                              <AvatarFallback name={__('Assigned to me', 'zenboards')} />
                            </AvatarRoot>
                            {__('Assigned to me', 'zenboards')}
                          </CheckboxLabel>
                        </CheckboxRoot>

                        <CheckboxRoot width="100%">
                          <CheckboxHiddenInput />
                          <CheckboxControl />
                          <CheckboxLabel width="100%">
                            <Dropdown
                              width="100%"
                              label={__('Additional assignees', 'zenboards')}
                              name="filters.assignee_dropdown"
                              options={assigneeOptions}
                              isMulti
                              showClear
                              onChange={handleAssigneeDropdownChange}
                            />
                          </CheckboxLabel>
                        </CheckboxRoot>
                      </Flex>
                    </Flex>

                    <Dropdown
                      width="100%"
                      label={__('Stage', 'zenboards')}
                      name="filters.stage"
                      options={stageOptions}
                      isMulti={false}
                      showClear
                      _defaultValue={stage || undefined}
                      onChange={(value) => setStage(value || '')}
                    />
                  </Flex>
                </Form>
              </Formik>
            </Dialog.Body>

            <Dialog.CloseTrigger asChild>
              <CloseButton size="xs" top="20px" right="24px" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};

export default TaskFilter;
