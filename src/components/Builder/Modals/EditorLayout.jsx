import React from 'react';
import { Tabs, Input, Slider, Select, ColorPicker, Space, Switch } from 'antd';
import { CloseOutlined, CopyOutlined } from '@ant-design/icons';

const EditorLayout = ({ title, settings, close, onSaveSettings }) => {
    const updateStyle = (key, value) => {
        onSaveSettings({ ...settings, [key]: value });
    };

    return (
        <div className="editor-sidebar-container">
            <div className="editor-sidebar-header">
                <span className="editor-title">{title || 'Button'}</span>
                <div className="header-actions">
                    <CopyOutlined className="action-icon" />
                    <CloseOutlined className="action-icon" onClick={close} />
                </div>
            </div>

            <Tabs defaultActiveKey="1" centered className="editor-tabs">
                <Tabs.TabPane tab="General" key="1">
                    <div className="settings-section">
                        <label>Button Text</label>
                        <Input 
                            value={settings.text || 'Button Text'} 
                            onChange={(e) => updateStyle('text', e.target.value)}
                        />
                        
                        <div className="setting-row">
                            <span>Full Width Button</span>
                            <Switch size="small" />
                        </div>

                        <label>Alignment</label>
                        <Select defaultValue="center" style={{ width: '100%' }}>
                            <Select.Option value="left">Left</Select.Option>
                            <Select.Option value="center">Center</Select.Option>
                            <Select.Option value="right">Right</Select.Option>
                        </Select>

                        <label>Color</label>
                        <ColorPicker 
                            value={settings.backgroundColor} 
                            onChange={(color) => updateStyle('backgroundColor', color.toHexString())} 
                            showText 
                        />
                    </div>
                </Tabs.TabPane>
                <Tabs.TabPane tab="Styles" key="2">
                    <div className="settings-section">
                        <label>Text Size</label>
                        <Slider 
                            min={10} max={100} 
                            value={parseInt(settings.fontSize)} 
                            onChange={(val) => updateStyle('fontSize', `${val}px`)} 
                        />
                        <label>Padding</label>
                        <Input 
                            value={settings.padding} 
                            onChange={(e) => updateStyle('padding', e.target.value)} 
                        />
                    </div>
                </Tabs.TabPane>
                <Tabs.TabPane tab="Advanced" key="3">
                    <div className="settings-section">Advanced controls here...</div>
                </Tabs.TabPane>
            </Tabs>
            
            <div className="editor-footer">
                <a href="#">Read Documentation</a>
            </div>
        </div>
    );
};

export default EditorLayout;