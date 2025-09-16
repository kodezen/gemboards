import { Menu, Portal, Button, Box, Flex } from '@chakra-ui/react';
import React from 'react';
import { PiDotsThreeBold } from 'react-icons/pi';
import { LuPencil } from 'react-icons/lu';
import { GoLink, GoPlus } from 'react-icons/go';
import { TbDroplet } from 'react-icons/tb';
import { LuSettings, LuCopy } from 'react-icons/lu';
import { FaRegStar } from 'react-icons/fa6';
import { HiOutlineArchive } from 'react-icons/hi';
import { FaRegTrashAlt } from 'react-icons/fa';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { __ } from '@wordpress/i18n';

const OptionMenu = () => {
  const options = [
    { label: 'Rename', value: 'rename', color: '#586774', icon: <LuPencil />, borer: 'none', rightIcon: '' , onClick:()=>{console.log('Rename')}},
    { label: 'Copy link', value: 'copy-link', color: '#586774', icon: <GoLink />, borer: '1px solid rgba(20, 26, 36, 0.10)', rightIcon: '' , onClick:()=>{console.log('Copy Link')}},
    { label: 'Create New', value: 'create-new', color: '#586774', icon: <GoPlus />, borer: 'none', rightIcon: <MdOutlineKeyboardArrowRight size={15}/> , onClick:()=>{console.log('Create New')}},
    { label: 'Color & icon', value: 'color-icon', color: '#586774', icon: <TbDroplet />, borer: 'none', rightIcon: <MdOutlineKeyboardArrowRight size={15}/> , onClick:()=>{console.log('Color & icon')}},
    { label: 'Project settings', value: 'project-settings', color: '#586774', icon: <LuSettings />, borer: 'none', rightIcon: '' , onClick:()=>{console.log('Project settings')}},
    { label: 'Favorite', value: 'favorite', color: '#586774', icon: <FaRegStar />, borer: 'none', rightIcon: '' , onClick:()=>{console.log('Favourite')}},
    { label: 'Duplicate', value: 'duplicate', color: '#586774', icon: <LuCopy />, borer: '1px solid rgba(20, 26, 36, 0.10)', rightIcon: '' , onClick:()=>{console.log('Duplicate')}},
    { label: 'Active', value: 'active', color: '#586774', icon: <HiOutlineArchive />, borer: 'none', rightIcon: '' , onClick:()=>{console.log('Active')}},
    { label: 'Delete', value: 'delete', color: '#E2483D', icon: <FaRegTrashAlt />, borer: 'none', rightIcon: '', onClick:()=>{console.log('Delete')} },
  ];

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button variant="plain" size="sm">
          <PiDotsThreeBold />
        </Button>
      </Menu.Trigger>

      <Portal>
        <Menu.Positioner>
          <Menu.Content
            minW="212px"       
            maxH="none"         
            overflow="visible"
            py="10px"
            p={0}
          >
            {options.map((option) => (
              <Menu.Item
                key={option.value}
                value={option.value}
                color={option.color}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                borderBottom={option.borer}
                paddingBlock="8px"
                 onClick={option.onClick}
              >
                <Flex alignItems="center" gap="6px">
                  {option.icon}
                  <span>{__(option.label , 'zenboards')}</span>
                </Flex>
                <Box color="#586774">{option.rightIcon}</Box>
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};

export default OptionMenu;
