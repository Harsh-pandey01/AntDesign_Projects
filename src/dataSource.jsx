import { Tag, Rate, Tooltip, Image, Space, Badge, Flex } from "antd";

export const productColumns = [
  {
    title: "Product",
    dataIndex: "title",
    key: "title",

    render: (text, record) => (
      <Flex className="gap-2 justify-start">
        <Image
          src={record.thumbnail}
          className="min-h-12 h-12 w-12 min-w-12 border border-neutral-200"
          preview={false}
          style={{ borderRadius: 8 }}
        />
        <Tooltip className="bg-nue" title={record.description}>
          <span className="font-medium min-w-50  text-xs cursor-pointer line-clamp-2">
            {text}
          </span>
        </Tooltip>
      </Flex>
    ),
  },

  {
    title: "Category",
    dataIndex: "category",
    key: "category",
    width: 120,
    render: (cat) => <Tag color="blue">{cat}</Tag>,
  },

  {
    title: "Brand",
    dataIndex: "brand",
    key: "brand",
    width: 120,
    render: (text) => {
      return <p className="text-sm leading-tight tracking-tight">{text}</p>;
    },
  },

  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    width: 120,
    sorter: (a, b) => a.price - b.price,
    render: (price, record) => (
      <div>
        <div className="font-semibold">${price}</div>
        <div className="text-xs text-green-600">
          {record.discountPercentage}% off
        </div>
      </div>
    ),
  },

  {
    title: "Rating",
    dataIndex: "rating",
    key: "rating",
    width: 140,
    sorter: (a, b) => a.rating - b.rating,
    render: (rating) => {
      return (
        <Space>
          <Rate className="text-sm" allowHalf disabled value={rating} />
        </Space>
      );
    },
  },

  {
    title: "Stock",
    dataIndex: "stock",
    key: "stock",
    width: 120,
    sorter: (a, b) => a.stock - b.stock,
    render: (stock) => (
      <Badge status={stock > 0 ? "success" : "error"} text={`${stock} units`} />
    ),
  },

  {
    title: "Status",
    dataIndex: "availabilityStatus",
    key: "availabilityStatus",
    width: 150,

    filters: [
      { text: "In Stock", value: "In Stock" },
      { text: "Out of Stock", value: "Out of Stock" },
    ],

    onFilter: (value, record) => record.availabilityStatus === value,

    render: (status) => (
      <Tag color={status === "In Stock" ? "green" : "red"}>{status}</Tag>
    ),
  },
  {
    title: "Tags",
    dataIndex: "tags",
    key: "tags",

    render: (tags) => (
      <Space wrap>
        {tags.map((tag) => (
          <Tag className="border border-neutral-300 " key={tag}>
            {tag}
          </Tag>
        ))}
      </Space>
    ),
  },
];
