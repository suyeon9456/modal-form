import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "./lib/schema";
import Button from "./components/Button";
import type { OverlayOptions } from "./lib/overlay";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface Props {
  onClose?: OverlayOptions<FormData>["close"];
}

export default function Form({ onClose }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onSubmit",
  });

  const submit = (data: FormData) => {
    console.log("폼 데이터:", data);
    alert("폼 제출 완료");
    onClose?.(data);
  };

  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      <div style={{ marginBottom: "16px" }}>
        <label
          htmlFor="name"
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "bold",
          }}
        >
          이름 <span style={{ color: "#dc3545" }}>*</span>
        </label>
        <input
          id="name"
          type="text"
          placeholder="이름을 입력하세요"
          {...register("name")}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          style={{
            width: "100%",
            padding: "8px",
            border: `1px solid ${errors.name ? "#dc3545" : "#ccc"}`,
            borderRadius: "4px",
            fontSize: "16px",
          }}
        />
        {errors.name && (
          <div
            id="name-error"
            role="alert"
            style={{
              color: "#dc3545",
              fontSize: "14px",
              marginTop: "4px",
            }}
          >
            {errors.name.message}
          </div>
        )}
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label
          htmlFor="email"
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "bold",
          }}
        >
          이메일 <span style={{ color: "#dc3545" }}>*</span>
        </label>
        <input
          id="email"
          type="email"
          placeholder="이메일을 입력하세요"
          {...register("email")}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          style={{
            width: "100%",
            padding: "8px",
            border: `1px solid ${errors.email ? "#dc3545" : "#ccc"}`,
            borderRadius: "4px",
            fontSize: "16px",
          }}
        />
        {errors.email && (
          <div
            id="email-error"
            role="alert"
            style={{
              color: "#dc3545",
              fontSize: "14px",
              marginTop: "4px",
            }}
          >
            {errors.email.message}
          </div>
        )}
      </div>

      <div style={{ marginBottom: "20px" }}>
        <label
          htmlFor="message"
          style={{
            display: "block",
            marginBottom: "8px",
            fontWeight: "bold",
          }}
        >
          메시지 <span style={{ color: "#dc3545" }}>*</span>
        </label>
        <textarea
          id="message"
          placeholder="메시지를 입력하세요"
          rows={4}
          {...register("message")}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          style={{
            width: "100%",
            padding: "8px",
            border: `1px solid ${errors.message ? "#dc3545" : "#ccc"}`,
            borderRadius: "4px",
            fontSize: "16px",
            resize: "vertical",
          }}
        />
        {errors.message && (
          <div
            id="message-error"
            role="alert"
            style={{
              color: "#dc3545",
              fontSize: "14px",
              marginTop: "4px",
            }}
          >
            {errors.message.message}
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          gap: "12px",
          justifyContent: "flex-end",
        }}
      >
        <Button
          type="button"
          onClick={() => onClose?.(null)}
          style={{
            backgroundColor: "#6c757d",
            color: "white",
            border: "none",
          }}
        >
          취소
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "제출 중..." : "제출"}
        </Button>
      </div>
    </form>
  );
}
