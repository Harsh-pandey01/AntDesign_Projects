import Icon, {
  DashboardOutlined,
  DoubleRightOutlined,
  PauseOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { Button, Flex, Layout, Space } from "antd";
import { Content } from "antd/es/layout/layout";
import Sider from "antd/es/layout/Sider";
import DashboardContent from "../component/DashboardContent";

function Dashboard() {
  const sideBarNavLinks = [
    {
      title: "Dashboard",
      icon: <DashboardOutlined />,
    },
    {
      title: "Authenticate",
      icon: <DoubleRightOutlined />,
    },
    {
      title: "WishList",
      icon: <SearchOutlined />,
    },
    {
      title: "Demo",
      icon: <PauseOutlined />,
    },
  ];

  return (
    <div>
      <Layout className="h-screen relative w-full">
        <Sider className="w-100 md:block hidden fixed h-full top-0 left-0 p-2 bg-gray-200 border-r border-neutral-400 border max-w-100">
          <h1 className="text-xl text-blue-800 font-semibold">QASolve.Ai</h1>
          <Flex vertical className="mt-10" gap="small">
            {sideBarNavLinks.map((items) => {
              return (
                <div className="">
                  <p className="text-sm  px-2 py-2 hover:bg-neutral-300 hover:text-blue-800 transition-all duration-50 ease-in cursor-pointer rounded-sm">
                    {items?.icon}
                    <span className="ml-2 group-hover:-translate-x-100 text-sm">
                      {items.title}
                    </span>
                  </p>
                </div>
              );
            })}
          </Flex>
        </Sider>
        <Content className="md:ml-50">
          <DashboardContent />
        </Content>
      </Layout>
    </div>
  );
}

export default Dashboard;
