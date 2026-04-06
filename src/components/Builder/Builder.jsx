import React, { Component } from 'react';
import { Layout, Tooltip } from 'antd';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import Frame from 'react-frame-component'; // Note: npm install react-frame-component
import { PlusOutlined, SettingOutlined, EyeOutlined, SaveOutlined, DesktopOutlined, TabletOutlined, MobileOutlined } from '@ant-design/icons';

import { EditorContextProvider } from '../../context/EditorContext';
import { AIContextProvider } from '../../context/AIContext';
import ModalManager from './ModalManager';
import './Builder.css';

class Builder extends Component {
    constructor(props) {
        super(props);
        this.state = {
            elements: [],
            settingsModal: null,
            currentEditItem: null,
            deviceType: 'desktop'
        };
    }

    handleAddButton = () => {
        const newEl = {
            id: Date.now(),
            type: 'BUTTON',
            name: 'Button',
            settings: { 
                text: 'Button Text',
                backgroundColor: '#4f46e5', 
                color: '#ffffff',
                padding: '12px 24px',
                fontSize: '16px',
                borderRadius: '6px',
                border: 'none',
                cursor: 'pointer'
            }
        };
        this.setState(prev => ({ elements: [...prev.elements, newEl] }));
    };

    handleSaveSettings = (updatedSettings) => {
        const { currentEditItem, elements } = this.state;
        const updatedElements = elements.map(el => 
            el.id === currentEditItem.id ? { ...el, settings: updatedSettings } : el
        );
        this.setState({ elements: updatedElements, currentEditItem: { ...currentEditItem, settings: updatedSettings } });
    };

    render() {
        const { elements, settingsModal, currentEditItem, deviceType } = this.state;

        return (
            <AIContextProvider>
                <EditorContextProvider value={{ ...this.state }}>
                    <DndProvider backend={HTML5Backend}>
                        <div className="builder-container">
                            <aside className="left-sidebar">
                                <div className="logo-dot" />
                                <Tooltip title="Add Button" placement="right">
                                    <div className="sidebar-icon" onClick={this.handleAddButton}><PlusOutlined /></div>
                                </Tooltip>
                                <SettingOutlined className="sidebar-icon" onClick={() => this.showSettingsModal('GLOBAL-SETTINGS')} />
                            </aside>

                            <main className="canvas-wrapper">
                                <header className="top-header">
                                    <div className="header-left">Untitled Page <span className="status-badge">Draft</span></div>
                                    <div className="header-center">
                                        <DesktopOutlined className={`device-icon ${deviceType === 'desktop' ? 'active' : ''}`} onClick={() => this.setState({deviceType: 'desktop'})} />
                                        <TabletOutlined className={`device-icon ${deviceType === 'tablet' ? 'active' : ''}`} onClick={() => this.setState({deviceType: 'tablet'})} />
                                        <MobileOutlined className={`device-icon ${deviceType === 'mobile' ? 'active' : ''}`} onClick={() => this.setState({deviceType: 'mobile'})} />
                                    </div>
                                    <div className="header-right">
                                        <button className="btn-secondary"><EyeOutlined /> Preview</button>
                                        <button className="btn-primary"><SaveOutlined /> Save Page</button>
                                    </div>
                                </header>

                                <div className={`main-canvas ${deviceType}-view`}>
                                    <Frame className="canvas-iframe" head={
                                        <style>{`
                                            body { margin: 0; padding: 20px; font-family: sans-serif; background: #f3f4f6; display: flex; flex-direction: column; align-items: center; }
                                            .btn-render { transition: 0.3s; margin: 10px; }
                                            .btn-render:hover { outline: 2px solid #4f46e5; outline-offset: 3px; }
                                        `}</style>
                                    }>
                                        {elements.length === 0 ? (
                                            <div style={{ textAlign: 'center', marginTop: '100px', border: '2px dashed #ccc', padding: '40px' }}>
                                                <h2>Canvas is Empty</h2>
                                                <button onClick={this.handleAddButton}>Add Button</button>
                                            </div>
                                        ) : (
                                            elements.map(el => (
                                                <button 
                                                    key={el.id} 
                                                    className="btn-render"
                                                    style={{ ...el.settings }}
                                                    onClick={() => this.showSettingsModal('COMPONENT_SETTINGS', el)}
                                                >
                                                    {el.settings.text}
                                                </button>
                                            ))
                                        )}
                                    </Frame>
                                </div>
                            </main>

                            <ModalManager 
                                activeModal={settingsModal}
                                data={currentEditItem}
                                handlers={{
                                    close: () => this.setState({settingsModal: null}),
                                    save: this.handleSaveSettings
                                }}
                            />
                        </div>
                    </DndProvider>
                </EditorContextProvider>
            </AIContextProvider>
        );
    }
}

export default Builder;