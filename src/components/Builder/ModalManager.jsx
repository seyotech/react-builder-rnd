import React from 'react';
import EditorLayout from './Modals/EditorLayout';
import SaveElementModal from './Modals/SaveElementModal';
import RenameElementModal from './Modals/RenameElementModal';

const ModalManager = ({ activeModal, data, handlers }) => {
    if (!activeModal) return null;

    const { close, save, globalChange, unlink } = handlers;

    const renderModalContent = () => {
        switch (activeModal) {
            case 'COMPONENT_SETTINGS':
                return (
                    <EditorLayout
                        settings={data?.settings}
                        close={close}
                        currentEditItem={data}
                        title={data?.name}
                        onSaveSettings={save}
                        isRenameable={true}
                    />
                );
            case 'GLOBAL-SETTINGS':
                return (
                    <EditorLayout
                        settings={data?.globalSettings}
                        close={close}
                        title="Global Styles"
                        onSaveSettings={globalChange}
                    />
                );
            case 'PAGE-SETTINGS':
                return (
                    <EditorLayout
                        title="Page & Settings"
                        close={close}
                        onSaveSettings={save}
                    />
                );
            case 'SHORTCUT-LIST':
                return <ShortcutList close={close} />;
            
            case 'SAVE_TO_COLLECTION':
                return <SaveElementModal data={data} onClose={close} visible={true} />;

            case 'RENAME_ELEMENT':
                return <RenameElementModal data={data} close={close} onSave={save} visible={true} />;

            case 'UNLINK_GLOBAL_ELEMENT':
                return <RemoveGlobalModal unlink={unlink} close={close} visible={true} />;

            default:
                return null;
        }
    };

    return (
        <>
            <div className="builder-overlay" onClick={close} />
            <div className="modal-container-wrapper">
                {renderModalContent()}
            </div>
        </>
    );
};

export default ModalManager;