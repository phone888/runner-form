import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginField, type LoginInput} from "../schema/login.schema";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../hooks/use-toast";
import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "../../components/ui/form";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { useAuth } from "../../auth/useAuth"; // 👈 เพิ่ม import

export default function LoginForm() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { login } = useAuth(); // 👈 ดึง login จาก context

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: LoginInput) => {
    const success = await login(data.name, data.email); // 👈 ใช้ login จริง
    if (success) {
      showToast("Login สำเร็จ", "ยินดีต้อนรับเข้าสู่ระบบ", "success");
      navigate("/dashboard");
    } else {
      showToast("Login ผิดพลาด", "Username หรือ Email ไม่ถูกต้อง", "error");
    }
  };

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto p-6 bg-white rounded shadow"
    >
      <FormItem>
        <FormLabel htmlFor="username">{LoginField.Username}</FormLabel>
        <FormControl>
          <Input
            id="username"
            type="text"
            placeholder={`ປ້ອນ ${LoginField.Username}`}
            {...register("name")}
            className={errors.name ? "border-red-500" : ""}
          />
        </FormControl>
        <FormMessage>{errors.name?.message}</FormMessage>
      </FormItem>

      <FormItem>
        <FormLabel htmlFor="email">{LoginField.Email}</FormLabel>
        <FormControl>
          <Input
            id="email"
            type="email"
            placeholder={`ປ້ອນ ${LoginField.Email}`}
            {...register("email")}
            className={errors.email ? "border-red-500" : ""}
          />
        </FormControl>
        <FormMessage>{errors.email?.message}</FormMessage>
      </FormItem>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "ກຳລັງເຂົ້າລະບົບ..." : "ເຂົ້າລະບົບ"}
      </Button>
    </Form>
  );
}
