import { Divider, Menu } from "antd";
import { useLocation, useNavigate } from 'react-router-dom';
import { Fragment, useEffect, useState } from "react";
import { adminItems, adminKeys } from "@layout/Partials/DynamicSubmenu/Admin";
import { clientItems, clientKeys } from "@layout/Partials/DynamicSubmenu/Client";
import { MainLogo } from "@assets/images";
import { MenuHolder, MenuImageProfile, Profile } from "@layout/Partials/Style";
import { useSelector } from "react-redux";
import { selectCurrentUser, selectCurrentUserRole } from "@modules/Auth/authSlice";
import { userRolesConfig } from "@router/config/roles";


export const SideMenu = ({ collapsed }) => {

    const [openKeys, setOpenKeys] = useState([]);
    const [activeTab, setActiveTab] = useState('')

    // ==========  Dynamic Items & Keys
    const [dynamicKeys, setDynamicKeys] = useState([])
    const [items, setItems] = useState([])

    const navigate = useNavigate();
    const route = useLocation()
    const ProfileName = useSelector(selectCurrentUser)
    const role = useSelector(selectCurrentUserRole)
    console.log(role === "superAdmin", 'iiiii');


    useEffect(() => {
        if (role === userRolesConfig.SUPERADMIN || role === userRolesConfig.ADMIN) {
            setDynamicKeys(adminKeys)
            setItems(adminItems(collapsed))
        } else if (role === userRolesConfig.USER) {
            setDynamicKeys(clientKeys)
            setItems(clientItems(collapsed))
        }
    }, [collapsed, role])


    useEffect(() => {
        const pathname = route.pathname;
        const parts = pathname.split('/');
        const lastPart = parts[1];
        setActiveTab(lastPart)
        const storedOpenKeys = JSON.parse(localStorage.getItem('openKeys'));
        if (storedOpenKeys) {
            setOpenKeys(storedOpenKeys);
        }
    }, [route])

    const onOpenChange = (keys) => {
        const latestOpenKey = keys.find((key) => openKeys.indexOf(key) === -1);
        if (dynamicKeys.indexOf(latestOpenKey) === -1) {
            localStorage.setItem('openKeys', JSON.stringify(keys));
            setOpenKeys(keys);
        } else {
            localStorage.setItem('openKeys', JSON.stringify(latestOpenKey ? [latestOpenKey] : []));
            setOpenKeys(latestOpenKey ? [latestOpenKey] : []);
        }
    };



    const onClick = ({ key }) => {
        if (key === null) {
        }
        else {
            navigate(`${key}/`)
        }
    }

    return (
    <Fragment>
      <Profile collapsed={collapsed}>
        {" "}
        {/* Remove When there is no Profile Img*/}
        <div>
          {/* <MenuImageProfile className={collapsed ? "active" : ""}>
            <img src={imageSrc} alt="Profile" />
          </MenuImageProfile> */}
        </div>
      </Profile>

      {/* <p style={{ fontSize: "16px", color: "#545454", textAlign: "center" }}>
        Administrator
      </p> */}

      {!collapsed && (
        <>
          <p
            style={{
              fontSize: "18px",
              color: "#fff",
              textTransform: "capitalize",
              textAlign: "center",
              fontWeight: "500",
              marginBottom: "2px"
            }}
          >
            {/* {userDetails ? userDetails?.userNmae : UserName} */}
          </p>
          <p
            style={{
              fontSize: "11px",
              color: "#fff",
              textTransform: "uppercase",
              textAlign: "center",
              fontWeight: "300",
            }}
          >
            {/* {userDetails ? userDetails?.roles : RoleName} */}
          </p>
        </>
      )}

      <MenuHolder>
        <Menu
          onClick={onClick}
          openKeys={openKeys}
          onOpenChange={onOpenChange}
          selectedKeys={[activeTab]}
          mode="inline"
          items={items}
          className="custom-sidebar-menu"
        />
      </MenuHolder>
    </Fragment>
    )
}

