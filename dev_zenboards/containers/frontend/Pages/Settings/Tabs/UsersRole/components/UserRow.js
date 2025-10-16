import React, { useEffect } from 'react';
import { Avatar, Flex, Table, Badge, Text, Menu, Portal } from '@chakra-ui/react';
import { HiDotsHorizontal } from 'react-icons/hi';
import { RiUserSettingsLine, RiDeleteBinLine } from 'react-icons/ri';
import ZBLabel from '@ZComponents/Chakra/Label/ZBLabel';
import { useDispatch, useSelector } from 'react-redux';
import { deleteUser, getAllProjects } from '@ZRedux/slices/settingSlice/settingSlice';

const UserRow = ({ item, index, onManagePermission }) => {

  const showName = item?.first_name || item?.last_name ? `${item?.first_name} ${item?.last_name}` : item?.username || 'N/A';
  return (
    <Table.Row key={item.id ?? index} background="white" borderTop="1px solid #CBD1D7">
      <Table.Cell padding="10px 14px" fontWeight="medium" color="#38414A" display="flex" gap="5px">
        <Avatar.Root size="sm">
          <Avatar.Fallback />
          <Avatar.Image src={item?.avatar_url || '/assets/images/avatar_placeholder.png'} rounded="full" />
        </Avatar.Root>
        <Flex flexDirection="column" alignItems="flex-start" w="100%">
          <ZBLabel fontSize="sm" fontWeight="medium" label={showName} />
          <ZBLabel type="subtitle" fontSize="xs" fontWeight="medium" label={`${item?.email ?? 'N/A'}`} />
        </Flex>
      </Table.Cell>

      <Table.Cell padding="10px 14px">
         {Array.isArray(item?.projects) && item.projects.length > 0 ? (
    item.projects.map((proj, i) => (
      <Badge
        key={i}
        bg={'#fff'}
        color={'#454F59'}
        fontSize="xs"
        px={2}
        py={1}
        border={'1px solid #CBD1D7'}
        borderRadius="md"
        mr="6px"
      >
        {proj.title}
      </Badge>
    ))
  )  : (
          <Text fontSize="sm" color="#38414A">N/A</Text>
        )}
      </Table.Cell>

      <Table.Cell padding="10px 14px" fontWeight="medium" color="#38414A">
        <Menu.Root>
          <Menu.Trigger display="flex" gap={2} alignItems="center" background="#F6F7F8" padding="10px" borderRadius="md" cursor="pointer">
            <HiDotsHorizontal />
          </Menu.Trigger>
          <Portal>
            <Menu.Positioner>
              <Menu.Content>
                <Menu.Item color="#586774" cursor="pointer" onClick={onManagePermission}>
                  <RiUserSettingsLine /> {'Manage permission'}
                </Menu.Item>
                {/* <Menu.Item color="#E2483D" 
                cursor="not-allowed" >
                  <RiDeleteBinLine /> {'Remove'}
                </Menu.Item> */}
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>
      </Table.Cell>
    </Table.Row>
  );
};

export default UserRow;
