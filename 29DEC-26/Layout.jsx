import { Link, Outlet } from "react-router-dom";
const Layout = () => {
  return (
    <>
      <Link to="home">Home</Link> |
      <Link to="insert">Insert</Link> |
      <Link to="display">Display</Link>
      <hr size="4" color="red" />

      <Outlet />

      <hr size="4" color="red" />
      www.emprecords.com all right reserved. 2027
    </>
  )
}

export default Layout;