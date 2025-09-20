import { overlay } from "./lib/overlay";
import Modal from "./components/Modal";
import Button from "./components/Button";
import Form from "./Form";

export default function ModalFormPage() {
  const handleOpenModal = () => {
    overlay.open(({ isOpen, close }) => {
      return (
        <Modal isOpen={isOpen} onClose={close} title="모달 폼">
          <Form />
        </Modal>
      );
    });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>모달 폼 페이지</h1>

      <Button onClick={handleOpenModal}>모달 열기</Button>
    </div>
  );
}
