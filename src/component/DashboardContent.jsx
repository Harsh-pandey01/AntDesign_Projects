import { SearchOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Flex, Input } from "antd";
import { Typography } from "antd";
import TableComponent from "./TableComponent";
import { useSearch } from "../context/seachContext";

const { Title, Paragraph, Text, Link } = Typography;

function DashboardContent() {
  const { searchRecord, setSearchRecord } = useSearch();

  return (
    <Flex vertical className="w-full relative ">
      <div className="px-5 sticky z-10 top-0 w-full  py-2 bg-gray-200 border-b border-neutral-400">
        <Flex justify="space-between" align="center">
          <Input
            size="large"
            value={searchRecord}
            onChange={(e) => {
              setSearchRecord(e.target.value);
            }}
            placeholder="Search for any record"
            className=" w-70 md:w-100 lg:150 rounded-full px-4"
            prefix={<SearchOutlined className="text-gray-400 mr-2 text-base" />}
          />
          <Flex gap={"small"}>
            <Button
              icon={<UserOutlined />}
              shape="round"
              className="bg-blue-600 text-white h-10 w-10"
            ></Button>
            <Flex vertical>
              <Text strong>Harsh</Text>
              <Text className="-mt-1 text-xs">Intern</Text>
            </Flex>
          </Flex>
        </Flex>
      </div>
      <div className=" relative overflow-auto  w-full">
        <TableComponent />
      </div>
    </Flex>
  );
}

export default DashboardContent;
