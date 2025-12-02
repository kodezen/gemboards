import {
  Box,
  Flex,
  Text,
  Button,
} from "@chakra-ui/react"
import { __ } from '@wordpress/i18n';
import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"

//icons
import { RxDashboard } from "react-icons/rx";
import { IoSettingsOutline } from "react-icons/io5";
import CreateProject from "@ZBComponents/ProjectsManagement/CreateProject";
import { IoIosArrowForward } from "react-icons/io";

const mainItems = [
  { title: "Dashboard", icon: RxDashboard, url: "/", },
  // { title: "Report", icon: FiPieChart, url: "/reports" },
  // { title: "Settings", icon: IoSettingsOutline, url: "/settings" },
  { title: "Settings", icon: IoSettingsOutline, url: "/settings" },
]

const ZBSidebar = ({ toggleOpen }) => {
  const boards = useSelector((state) => state.boards);
  const [expandedBoards, setExpandedBoards] = useState(["Kanban board"]);
  const [activeBoardId, setActiveBoardId] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const toggleBoard = (boardTitle) => {
    setExpandedBoards((prev) =>
      prev.includes(boardTitle)
        ? prev.filter((title) => title !== boardTitle)
        : [...prev, boardTitle]
    )
  }

  const activeRoutePath = `/${location.pathname.split('/')[1]}`;
  const activeRoutePathForBoards = `/${location.pathname.split('/')[2]}`;
  const dispatch = useDispatch();

  return (
    <>
      <Flex direction="column" width={toggleOpen ? "264px" : "64px"} borderRight="1px solid var(--zenboards-border-color)">
        <Box padding="20px 16px 16px 16px">
          {toggleOpen && (
            <Text fontSize="12px" fontWeight="500" lineHeight="16px" p={1} mb={1}>
              {__(' MAIN', 'zenboards')}
            </Text>
          )}

          {mainItems.map((item, index, array) => {
            if (activeRoutePath === item.url) item.isActive = true;
            else item.isActive = false;

            return (
              <Button
                onClick={() => navigate(item.url)}
                _hover={{ bg: "gray.50" }}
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
                {toggleOpen ? (
                  <>
                    <Flex gap={1}>
                      {item.icon && <item.icon />}
                      <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-color)">
                        {__(item?.title, "zenboards")}
                      </Text>
                    </Flex>
                    {item?.isActive && <IoIosArrowForward />}
                  </>
                ) : (
                  item.icon && <item.icon />
                )}
              </Button>
            )
          })}
        </Box>

        {toggleOpen && <CreateProject toggleOpen={toggleOpen} />}
      </Flex>
    </>
  )
}

export default ZBSidebar;
