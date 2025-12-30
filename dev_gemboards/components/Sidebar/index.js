import { Flex, Text, Button, Image, Box, Separator, } from "@chakra-ui/react"
import { __ } from '@wordpress/i18n';
import { useLocation, useNavigate } from "react-router-dom"
import CreateProject from "@GemBoardsComponents/ProjectsManagement/CreateProject";
import ZBCustomDrawer from "@GemBoardsComponents/Chakra/GemBoardDrawer/GemBoardCustomDrawer";
import { is_pro, plugin_root_url } from "@GemBoardsUtils/helper";
import GemBoardsTooltip from "@GemBoardsComponents/GemBoardsTooltip";
//icons
import { RxDashboard } from "react-icons/rx";
import { IoIosArrowForward } from "react-icons/io";
import { TbLayoutSidebarLeftExpand, TbLayoutSidebarRightExpand } from "react-icons/tb";
import { LuCrown, LuSettings } from "react-icons/lu";
import { smPlainBtn } from "../../../assets/scss/chakra";

const mainItems = [
  { title: __('Dashboard', 'gemboards'), icon: RxDashboard, url: "/", },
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
        <Flex justifyContent="space-between" alignItems="center" p="12px 16px" borderBottom="1px solid var(--gemboards-border-color)">
          {toggleOpen && <Image src={plugin_root_url + "/assets/images/logo.svg"} width="24px" />}
          <GemBoardsTooltip content={__("Collapse sidebar", 'gemboards')} delay={0} showDelay={0} position="bottom-left" suffix="topbar">
            <Button p={1} minW="auto" height="auto" variant="plain" onClick={() => setToggleOpen(!toggleOpen)}>
              {toggleOpen ? <TbLayoutSidebarRightExpand /> : <TbLayoutSidebarLeftExpand />}
            </Button>
          </GemBoardsTooltip>
        </Flex>

        <Box p="20px 16px 12px 20px" borderBottom="1px solid var(--gemboards-border-color)">
          <Text fontSize="12px" fontWeight="500" lineHeight="16px" color="var(--gemboards-font-color)" p={1} mb={1}>
            {__('MAIN', 'gemboards')}
          </Text>

          {mainItems.map((item, index, array) => {
            if (activeRoutePath === item.url) item.isActive = true;
            else item.isActive = false;

            return (
              <Button
                onClick={() => navigate(item.url)}
                _hover={{ bg: "var(--gemboards-secondary-color)" }}
                key={index}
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
                color={!toggleOpen && item.isActive ? "var(--gemboards-primary-color)" : "var(--gemboards-font-color)"}
              >
                <Flex gap={1}>
                  {item.icon && <item.icon />}
                  <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--gemboards-font-color)">
                    {__(item?.title, "gemboards")}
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
          p="0px 0px 0px 16px"
        >
          <CreateProject toggleOpen={toggleOpen} />
        </Box>

        <Box borderTop="1px solid var(--gemboards-border-color)" p={4} position="fixed" bottom={0} width="100%" bg="#fff">
          {is_pro ? (
            <Button
              onClick={() => navigate("/settings")}
              {...smPlainBtn}
              width="100%"
            >
              <LuSettings />
              {__("Settings", "gemboards")}
            </Button>
          ) : (
            <Flex justifyContent="space-between" gap={2}>
              <Button
                onClick={() => navigate("/settings")}
                {...smPlainBtn}
                width="calc(50% - 8px)"
              >
                <LuSettings />
                {__("Settings", "gemboards")}
              </Button>

              <Separator orientation="vertical" height="5" />

              <Button
                onClick={() =>
                  window.open(
                    'https://gemboards.com/pricing/',
                    '_blank'
                  )
                }
                {...smPlainBtn}
                width="calc(50% - 8px)"
              >
                <LuCrown />
                {__("Upgrade", "gemboards")}
              </Button>
            </Flex>
          )}
        </Box>
      </ZBCustomDrawer>
    </>
  )
}

export default ZBSidebar;
