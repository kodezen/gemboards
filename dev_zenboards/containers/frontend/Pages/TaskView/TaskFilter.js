import React, { useMemo, useState } from 'react';
import { __ } from '@wordpress/i18n';
import ZBDrawer from '@ZBComponents/Chakra/ZBDrawer';
import { AvatarFallback, AvatarImage, AvatarRoot, Badge, CheckboxControl, CheckboxHiddenInput, CheckboxLabel, CheckboxRoot, Flex, Input, InputGroup, Text, Button } from '@chakra-ui/react';
import Dropdown from '@ZBComponents/Dropdown';
//icons
import { CiSearch } from "react-icons/ci";
import ZBCustomDrawer from '@ZBComponents/Chakra/ZBDrawer/ZBCustomDrawer';
import { useFormikContext } from 'formik';
import { current_user_id, generateSlug } from '@ZBUtils/helper';

const TaskFilter = ({
    open,
    onClose,
    members = [],
    columns = [],
    onApply = () => {}
}) => {
    const { setFieldValue, values } = useFormikContext();
    const [assignedToMe, setAssignedToMe] = useState(false);
    const [notAssigned, setNotAssigned] = useState(false);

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

    const handleSearchChange = (e) => {
        setFieldValue('filters.search', e.target.value);
    };

    const handleAssigneeDropdownChange = (idsOrSingle) => {
        const arr = Array.isArray(idsOrSingle) ? idsOrSingle : [idsOrSingle];
        const final = [
            ...arr.map(String),
            ...(assignedToMe ? [String(current_user_id)] : []),
            ...(notAssigned ? ['not-assigned'] : []),
        ];
        // Deduplicate
        const unique = Array.from(new Set(final.filter(Boolean)));
        setFieldValue('filters.assignee_ids', unique);
    };

    const toggleAssignedToMe = () => {
        const newVal = !assignedToMe;
        setAssignedToMe(newVal);
        const current = values?.filters?.assignee_ids || [];
        const next = newVal
            ? Array.from(new Set([String(current_user_id), ...current]))
            : current.filter(x => String(x) !== String(current_user_id));
        setFieldValue('filters.assignee_ids', next);
    };

    const toggleNotAssigned = () => {
        const newVal = !notAssigned;
        setNotAssigned(newVal);
        const current = values?.filters?.assignee_ids || [];
        const next = newVal
            ? Array.from(new Set(['not-assigned', ...current]))
            : current.filter(x => String(x) !== 'not-assigned');
        setFieldValue('filters.assignee_ids', next);
    };

    const applyFilters = () => {
        const filterValues = {
            search: values?.filters?.search || '',
            stage: values?.filters?.stage || '',
            assignee_ids: values?.filters?.assignee_ids || [],
        };
        onApply(filterValues);
    };

    const clearFilters = () => {
        setFieldValue('filters.search', '');
        setFieldValue('filters.stage', '');
        setFieldValue('filters.assignee_ids', []);
        setAssignedToMe(false);
        setNotAssigned(false);
        onApply({ search: '', stage: '', assignee_ids: [] });
    };

    return (
        <ZBCustomDrawer
            open={open}
            close={onClose}
            title={__('Filter', 'zenboards')}
            shrinkPageOnOpen={true}
            closeOnInteractOutside={false}
            backdrop={false}
            resize={false}
            size="sm"
            suffix="task-filter"
        >
            <Flex flexDirection="column" alignItems="center" width="100%" gap="24px" marginTop="24px">
                <InputGroup flex="1" startElement={<CiSearch />}>
                    <Input
                        placeholder={__('Search cards, members, and more...', 'zenboards')}
                        value={values?.filters?.search || ''}
                        onChange={handleSearchChange}
                    />
                </InputGroup>

                <Flex flexDirection="column" alignItems="flex-start" gap="12px" width="100%">
                    <Text color="gray.700" fontSize="16px" fontWeight="600">{__('Assignee', 'zenboards')}</Text>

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
                        <CheckboxRoot onClick={toggleNotAssigned}>
                            <CheckboxHiddenInput />
                            <CheckboxControl />
                            <CheckboxLabel display="flex" gap="8px" alignItems="center" fontSize="16px" fontWeight="500">
                                <AvatarRoot size="xs">
                                    <AvatarFallback name={__('No assignee', 'zenboards')} />
                                </AvatarRoot>
                                {__('No assignee', 'zenboards')}
                            </CheckboxLabel>
                        </CheckboxRoot>
                        <CheckboxRoot onClick={toggleAssignedToMe}>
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
                                    width='100%'
                                    label={__('Additional assignees', 'zenboards')}
                                    name='filters.assignee_dropdown'
                                    options={assigneeOptions}
                                    isMulti={true}
                                    showClear={true}
                                    onChange={handleAssigneeDropdownChange}
                                  />
                            </CheckboxLabel>
                        </CheckboxRoot>
                    </Flex>
                </Flex>

                <Flex flexDirection="column" alignItems="flex-start" gap="12px" width="100%">
                    <Text color="gray.700" fontSize="16px" fontWeight="600">{__('Stage', 'zenboards')}</Text>
                    <Dropdown
                        width='100%'
                        label={__('Stage', 'zenboards')}
                        name='filters.stage'
                        options={stageOptions}
                        isMulti={false}
                        showClear={true}
                        _defaultValue={values?.filters?.stage || undefined}
                        onChange={(value) => setFieldValue('filters.stage', value)}
                    />
                </Flex>

                {/* <Flex flexDirection="column" alignItems="flex-start" gap="12px" width="100%">
                    <Text color="gray.700" fontSize="16px" fontWeight="600">{__('Task Status', 'zenboards')}</Text>
                    <Flex flexDirection="column" alignItems="flex-start" gap="8px" width="100%">
                        {checkboxItems2.map((item) => (
                            <CheckboxRoot key={item.id}>
                                <CheckboxHiddenInput />
                                <CheckboxControl />
                                <CheckboxLabel fontSize="16px" fontWeight="500">
                                    {item.label}
                                </CheckboxLabel>
                            </CheckboxRoot>
                        ))}
                    </Flex>
                </Flex> */}

                {/* Actions */}
                <Flex flexDirection="row" alignItems="center" gap="8px" width="100%">
                    <Button variant="solid" bg="var(--zenboards-primary-color)" color="#FFF" onClick={applyFilters}>
                        {__('Apply Filter', 'zenboards')}
                    </Button>
                    <Button variant="outline" onClick={clearFilters}>
                        {__('Clear', 'zenboards')}
                    </Button>
                </Flex>
            </Flex>
        </ZBCustomDrawer>
    );
};

export default TaskFilter;
