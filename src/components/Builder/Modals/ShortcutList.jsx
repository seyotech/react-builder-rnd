import React from 'react';
import { Modal } from 'antd';

const ShortcutList = ({ close }) => {
    return (
        <Modal
            title="Keyboard Shortcuts"
            open={true}
            onCancel={close}
            footer={null}
        >
            <ul>
                <li>Ctrl + S : Save Page</li>
                <li>Ctrl + Z : Undo</li>
                <li>Delete : Remove Element</li>
            </ul>
        </Modal>
    );
};

export default ShortcutList;