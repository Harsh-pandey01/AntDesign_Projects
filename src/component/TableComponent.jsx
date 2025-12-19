import { Table } from "antd";
import React, { useEffect, useState } from "react";

function TableComponent() {
  const [commentsData, setCommentsData] = useState([]);

  const fetchAllTheComments = async () => {
    try {
      const res = await fetch("https://dummyjson.com/comments");
      const { comments } = await res.json();
      console.log(comments);
      setCommentsData(comments);
    } catch (err) {
      console.log(err);
    }
  };
  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 80,
    },
    {
      title: "Comment",
      dataIndex: "body",
      key: "body",
      ellipsis: true,
    },
    {
      title: "Post ID",
      dataIndex: "postId",
      key: "postId",
      width: 100,
    },
    {
      title: "Likes",
      dataIndex: "likes",
      key: "likes",
      width: 80,
      sorter: (a, b) => a.likes - b.likes,
    },
    {
      title: "Username",
      dataIndex: ["user", "username"],
      key: "username",
    },
    {
      title: "Full Name",
      dataIndex: ["user", "fullName"],
      key: "fullName",
    },
  ];

  useEffect(() => {
    fetchAllTheComments();
  });

  return (
    <div>
      <Table columns={columns} dataSource={commentsData}></Table>
    </div>
  );
}

export default TableComponent;
