import React from "react";
import { Layout, Menu } from "antd";
import { Link, Outlet, useLocation } from "react-router-dom";

const { Header, Content, Footer } = Layout;

const MainLayout = () => {
  const location = useLocation();

  const menuItems = [
    {
      key: "/",
      label: <Link to="/">Главная</Link>,
    },
    {
      key: "/about",
      label: <Link to="/about">О нас</Link>,
    },
    {
      key: "/posts",
      label: <Link to="/posts">Посты</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header style={{ display: "flex", alignItems: "center" }}>
        <div
          style={{ color: "white", marginRight: "30px", fontWeight: "bold" }}
        >
          BLOG
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>

      <Content style={{ padding: "20px 50px", background: "#fff" }}>
        <div style={{ minHeight: "380px" }}>
          <Outlet />
        </div>
      </Content>

      <Footer style={{ textAlign: "center" }}>Блог на React</Footer>
    </Layout>
  );
};

export default MainLayout;
