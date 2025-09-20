import * as yup from "yup";

export const schema = yup.object({
  name: yup
    .string()
    .required("이름을 입력해주세요")
    .min(2, "이름은 최소 2글자 이상이어야 합니다"),
  email: yup
    .string()
    .required("이메일을 입력해주세요")
    .email("올바른 이메일 형식이 아닙니다"),
  message: yup
    .string()
    .required("메시지를 입력해주세요")
    .max(500, "메시지는 500글자를 초과할 수 없습니다"),
});
