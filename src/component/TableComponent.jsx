import {
  FileAddFilled,
  ProductOutlined,
  UserAddOutlined,
} from "@ant-design/icons";
import { Button, Divider, Flex, Spin, Table } from "antd";
import React, { useEffect, useState } from "react";
import { productColumns } from "../dataSource";
import { useSearch } from "../context/seachContext";

function TableComponent() {
  const [productsData, setProductsData] = useState([]);
  const { searchRecord } = useSearch();
  const fetchAllTheComments = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const { products } = await res.json();
      console.log(products);
      setProductsData(products);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchAllTheComments();
  }, []);

  const filteredData = productsData.filter((item) => {
    return item.title.toLowerCase().includes(searchRecord.toLowerCase());
  });

  return (
    <div className="px-2 py-2 min-w-fit w-full ">
      <Flex className=" px-2 h-full w-full" vertical>
        <Flex justify="md:flex-end" className="my-2 ">
          <Button className="bg-blue-500 text-white" icon={<ProductOutlined />}>
            Add Product
          </Button>
        </Flex>
        <div className="mt-2">
          {!filteredData.length ? (
            <div className="flex items-center justify-center">
              <Spin />
            </div>
          ) : (
            <Table
              rowKey={(record) => record.sku || record.title}
              bordered
              className="border border-neutral-400 rounded-2xl overflow-clip"
              columns={productColumns}
              dataSource={filteredData}
              rowSelection={{
                type: "check", // "radio" for single select, "checkbox" for multiple
                onChange: (selectedRowKeys, selectedRows) => {
                  console.log("Selected Keys:", selectedRowKeys);
                  console.log("Selected Rows:", selectedRows);
                },
                getCheckboxProps: (record) => ({
                  disabled: record.stock === 0, // optional: disable selection if out of stock
                }),
              }}
            ></Table>
          )}
        </div>
      </Flex>
    </div>
  );
}

export default TableComponent;
