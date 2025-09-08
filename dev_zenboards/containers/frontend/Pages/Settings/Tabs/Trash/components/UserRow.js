import React from 'react';
import { Avatar, Table, Text, Menu, Portal } from '@chakra-ui/react';
import { HiDotsHorizontal } from 'react-icons/hi';
import { RiDeleteBinLine } from 'react-icons/ri';
import ZBLabel from '@ZComponents/Chakra/Label/ZBLabel';
import { LuRotateCw } from 'react-icons/lu';

const UserRow = ({ item, index, onManagePermission }) => {
  return (
    <Table.Row key={item.user_id ?? index} background="white" borderTop="1px solid #CBD1D7">
      <Table.Cell padding="10px 14px" fontWeight="medium" color="#38414A">
        <Text>{item?.name ?? 'N/A'}</Text>
      </Table.Cell>

      <Table.Cell padding="10px 14px" fontWeight="medium" color="#38414A">
        <Text>{item?.type ?? 'N/A'}</Text>
      </Table.Cell>
      
      <Table.Cell padding="10px 14px" fontWeight="medium" color="#38414A">
        <Text>{item?.date ?? 'N/A'}</Text>
      </Table.Cell>
      
      <Table.Cell padding="10px 14px" fontWeight="medium" color="#38414A" display="flex" gap="5px">
        <Avatar.Root size="sm">
          <Avatar.Fallback />
          <Avatar.Image src={item?.avatar_url || '/assets/images/avatar_placeholder.png'} rounded="full" />
        </Avatar.Root>
        <ZBLabel fontSize="sm" fontWeight="medium" label={`${item?.first_name} ${item?.last_name}`} />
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
                  <LuRotateCw /> {'Restore'}
                </Menu.Item>
                <Menu.Item color="#E2483D" cursor="not-allowed">
                  <RiDeleteBinLine /> {'Delete Forever'}
                </Menu.Item>
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>
      </Table.Cell>
    </Table.Row>
  );
};

export default UserRow;
