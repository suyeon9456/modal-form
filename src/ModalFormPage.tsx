import { overlay } from "./lib/overlay";
import Modal from "./components/Modal";
import Button from "./components/Button";
import Form from "./Form";

export default function ModalFormPage() {
  const handleOpenModal = async () => {
    const result = await overlay.open(({ isOpen, close }) => {
      return (
        <Modal isOpen={isOpen} onClose={() => close(null)} title="모달 폼">
          <Form onClose={close} />
        </Modal>
      );
    });
    console.log("제출 완료!:", result);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>모달 폼 페이지</h1>

      <Button onClick={handleOpenModal}>모달 열기</Button>
    </div>
  );
}
