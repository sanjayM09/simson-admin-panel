import React, { useLayoutEffect, useState, useEffect } from 'react'
import { BodyContent, HeaderNav, MainLayout, SideMenuLayout, TopHeader } from '@layout/Partials/Style'
import { Drawer, Layout } from 'antd'
import { Button } from '@components/form'
import { SideMenu } from '@layout/Partials/SideMenu'
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
} from '@ant-design/icons';
import { NavHeader } from '@layout/Partials/NavHeader'

const DashboardLayout = ({ children }) => {
    const [collapsed, setCollapsed] = useState(false);
    const [open, setOpen] = useState(false);
    const [placement, setPlacement] = useState('left');
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkIsMobile = () => {
            const mobile = window.innerWidth <= 900;
            setIsMobile(mobile);
            // Auto-collapse on mobile
            if (mobile && !collapsed) {
                setCollapsed(true);
            }
        };

        checkIsMobile();
        window.addEventListener('resize', checkIsMobile);
        return () => window.removeEventListener('resize', checkIsMobile);
    }, [collapsed]);

    const updateCollapse = () => {
        setCollapsed(!collapsed)
    }

    useLayoutEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    const showDrawer = () => {
        setOpen(true);
    };

    const onClose = () => {
        setOpen(false);
    };

    const onChange = (e) => {
        setPlacement(e.target.value);
    };

    return (
        <MainLayout>
            <Layout style={{ minHeight: '100vh' }}>
                {/* Desktop Sidebar */}
                <SideMenuLayout 
                    width={collapsed ? 80 : 280}
                    trigger={null} 
                    collapsible 
                    collapsed={collapsed}
                    style={{
                        overflow: 'auto',
                        height: '100vh',
                        position: 'fixed',
                        left: 0,
                        top: 0,
                        bottom: 0,
                        zIndex: 1000,
                        transition: 'all 0.2s',
                        display: isMobile ? 'none' : 'block'
                    }}
                >
                    <HeaderNav style={{ 
                        position: 'sticky', 
                        top: 0, 
                        zIndex: 1001,
                        background: '#fff',
                        borderBottom: '1px solid #f0f0f0'
                    }}>
                        <Button
                            type="text"
                            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                            onClick={() => setCollapsed(!collapsed)}
                            style={{
                                fontSize: '16px',
                                width: 40,
                                height: 40,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}
                        />
                        <div style={{ flex: 1, overflow: 'hidden' }}>
                            {!collapsed && (
                                <h3 style={{ 
                                    // fontSize: '20px', 
                                    // marginLeft: '10px',
                                    // margin: 0,
                                    // whiteSpace: 'nowrap',
                                    // color: '#1890ff',
                                    // fontWeight: '600'
                                }}>
                                    SIMSON
                                </h3>
                            )}
                        </div>
                    </HeaderNav>
                    <SideMenu collapsed={collapsed} />
                </SideMenuLayout>

                {/* Mobile Drawer */}
                <Drawer
                    title={
                        <div
                        //  style={{ 
                        //     display: 'flex', 
                        //     alignItems: 'center',
                        //     color: '#1890ff',
                        //     fontWeight: '600',
                        //     fontSize: '18px'
                        // }}
                        >
                            SIMSON
                        </div>
                    }
                    placement={placement}
                    closable={true}
                    onClose={onClose}
                    open={open}
                    key={placement}
                    width={280}
                    bodyStyle={{ padding: 0 }}
                    headerStyle={{ 
                        borderBottom: '1px solid #f0f0f0',
                        background: '#fafafa'
                    }}
                >
                    <SideMenu collapsed={false} />
                </Drawer>
                
                {/* Main Content Area */}
                <Layout style={{ 
                    marginLeft: isMobile ? 0 : (collapsed ? 80 : 280),
                    transition: 'margin-left 0.2s',
                    minHeight: '100vh'
                }}>
                    {/* Top Header */}
                    <TopHeader style={{
                        position: 'fixed',
                        width: isMobile ? '100%' : `calc(100% - ${collapsed ? 80 : 280}px)`,
                        right: 0,
                        top: 0,
                        zIndex: 999,
                        transition: 'width 0.2s',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                        borderBottom: '1px solid #f0f0f0'
                    }}>
                        <NavHeader 
                            updateCollapse={updateCollapse} 
                            showDrawer={showDrawer} 
                            collapsed={collapsed}
                        />
                    </TopHeader>

                    {/* Content Body */}
                    <BodyContent
                        style={{
                            margin: 0,
                            padding: '24px',
                            marginTop: '70px', // Account for fixed header
                            minHeight: 'calc(100vh - 70px)',
                            background: '#f5f5f5',
                            overflow: 'auto'
                        }}
                    >
                        <div >
                            {children}
                        </div>
                    </BodyContent>
                </Layout>
            </Layout>
        </MainLayout>
    )
}

export default DashboardLayout