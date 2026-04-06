import React from 'react';
import { Modal } from 'antd';

const RenameGlobalModal = ({ visible, data, close, onSave }) => {
    return (
        <Modal title="Rename Element" open={visible} onCancel={close}>
            <input type="text" defaultValue={data?.name} />
        </Modal>
    );
};

export default RenameGlobalModal;