import { StyleProvider } from "@ant-design/cssinjs";
import { ConfigProvider, Button, Space, FloatButton } from "antd";
import TableComponent from "./component/TableComponent";
import Dashboard from "./Page/Dashboard";
function App() {
  return (
    <div className="ant-app">
      <StyleProvider layer>
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: "#9677ff", // Your global default blue
              borderRadius: 4,
            },
          }}
        >
          {/* <TableComponent /> */}
          <Dashboard />
        </ConfigProvider>
      </StyleProvider>
    </div>
  );
}

export default App;
