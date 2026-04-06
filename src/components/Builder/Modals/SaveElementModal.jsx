import React from 'react';
import { Modal } from 'antd';

const SaveElementModal = ({ visible, data, onClose, elRef }) => {
    return (
        <Modal
            title="Save Element to Collection"
            open={visible}
            onCancel={onClose}
            onOk={onClose}
        >
            <p>Saving: {data?.name}</p>
        </Modal>
    );
};

export default SaveElementModal;