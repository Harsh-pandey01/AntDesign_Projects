import { StyleProvider } from "@ant-design/cssinjs";
import { ConfigProvider, Button, Space, FloatButton } from "antd";
import TableComponent from "./component/TableComponent";
function App() {
  return (
    <div>
      <StyleProvider layer>
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: "#9677ff", // Your global default blue
              borderRadius: 4,
            },
          }}
        >
          <TableComponent />
        </ConfigProvider>
      </StyleProvider>
    </div>
  );
}

export default App;
