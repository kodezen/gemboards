import {
  Flex,
  Text,
  Button,
  Image,
  Box,
} from "@chakra-ui/react"
import { __ } from '@wordpress/i18n';
import { useLocation, useNavigate } from "react-router-dom"
import CreateProject from "@ZBComponents/ProjectsManagement/CreateProject";
import ZBCustomDrawer from "@ZBComponents/Chakra/ZBDrawer/ZBCustomDrawer";
import { plugin_root_url } from "@ZBUtils/helper";

//icons
import { RxDashboard } from "react-icons/rx";
import { IoSettingsOutline } from "react-icons/io5";
import { IoIosArrowForward } from "react-icons/io";
import { TbLayoutSidebarLeftExpand, TbLayoutSidebarRightExpand } from "react-icons/tb";
import ZenBoardsTooltip from "@ZBComponents/ZenBoardsTooltip";

const mainItems = [
  { title: "Dashboard", icon: RxDashboard, url: "/", },
  // { title: "Report", icon: FiPieChart, url: "/reports" },
  // { title: "Settings", icon: IoSettingsOutline, url: "/settings" },
]

const footerItems = [
  { title: "Settings", icon: IoSettingsOutline, url: "/settings" },
]

const ZBSidebar = ({ toggleOpen, setToggleOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const activeRoutePath = `/${location.pathname.split('/')[1]}`;

  return (
    <>
      <ZBCustomDrawer
        open={toggleOpen}
        onOpenChange={() => setToggleOpen(!toggleOpen)}
        placement="start"
        shrinkPageOnOpen={true}
        backdrop={false}
        header={false}
        suffix="sidebar"
      >
        <Flex justifyContent="space-between" alignItems="center" p="12px 16px" borderBottom="1px solid var(--zenboards-border-color)">
          {toggleOpen && <Image src={plugin_root_url + "/assets/images/logo.svg"} />}
          <ZenBoardsTooltip content={__("Collapse sidebar", 'zenboards')} delay={0} showDelay={0} position="bottom-left" suffix="topbar">
            <Button p={1} minW="auto" height="auto" variant="plain" onClick={() => setToggleOpen(!toggleOpen)}>
              {toggleOpen ? <TbLayoutSidebarLeftExpand /> : <TbLayoutSidebarRightExpand />}
            </Button>
          </ZenBoardsTooltip>
        </Flex>

        <Box p="20px 16px 12px 20px" borderBottom="1px solid var(--zenboards-border-color)">
          <Text fontSize="12px" fontWeight="500" lineHeight="16px" p={1} mb={1}>
            {__(' MAIN', 'zenboards')}
          </Text>

          {mainItems.map((item, index, array) => {
            if (activeRoutePath === item.url) item.isActive = true;
            else item.isActive = false;

            return (
              <Button
                onClick={() => navigate(item.url)}
                _hover={{ bg: "var(--zenboards-secondary-color)" }}
                key={item?.index}
                size="sm"
                fontWeight="500"
                variant="plain"
                display="flex"
                justifyContent="space-between"
                gap={3}
                width="100%"
                padding="8px"
                height="auto"
                marginBottom={index === array.length - 1 ? "0px" : "4px"}
                color={!toggleOpen && item.isActive ? "var(--zenboards-primary-color)" : "var(--zenboards-font-color)"}
              >
                <Flex gap={1}>
                  {item.icon && <item.icon />}
                  <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-color)">
                    {__(item?.title, "zenboards")}
                  </Text>
                </Flex>
                {item?.isActive && <IoIosArrowForward />}
              </Button>
            )
          })}
        </Box>

        <Box
          height="calc(100vh - 202px)"
          overflowY="auto"
          css={{
            '&::-webkit-scrollbar': {
              width: '6px',
            },
            '&::-webkit-scrollbar-track': {
              width: '6px',
            },
            '&::-webkit-scrollbar-thumb': {
              background: "#CBD1D7",
              borderRadius: '9999px',
            },
          }}
          p="0px 16px"
        >
          <CreateProject toggleOpen={toggleOpen} />
        </Box>

        <Box borderTop="1px solid var(--zenboards-border-color)" p={4} position="fixed" bottom={0} width="100%" bg="#fff">
          {footerItems.map((item, index, array) => {
            if (activeRoutePath === item.url) item.isActive = true;
            else item.isActive = false;

            return (
              <Button
                onClick={() => navigate(item.url)}
                _hover={{ bg: "var(--zenboards-secondary-color)" }}
                key={item?.index}
                size="sm"
                fontSize="14px"
                lineHeight="20px"
                fontWeight="500"
                variant="plain"
                display="flex"
                justifyContent="flex-start"
                gap={2}
                width="100%"
                padding="4px"
                height="auto"
                color="var(--zenboards-font-black)"
              >
                {item.icon && <item.icon />}
                {__(item?.title, "zenboards")}
              </Button>
            )
          })}
        </Box>
      </ZBCustomDrawer>
    </>
  )
}

export default ZBSidebar;
