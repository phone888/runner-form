import { useForm } from "react-hook-form";
import {
  UserField,
  usersSchema,
  type UserSchemaType,
} from "../schema/user.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
} from "../../../components/ui/form";
import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { useToast } from "../../../hooks/use-toast";
import { createUser } from "../repositories/user.service"; // ปรับ path ให้ตรงกับที่คุณเก็บฟังก์ชัน


export default function UserForm({
  onUserCreated,
}: {
  onUserCreated: () => void;
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UserSchemaType>({
    resolver: zodResolver(usersSchema),
    mode: "onChange",
  });

  const { showToast } = useToast();

  const onSubmit = async (data: UserSchemaType) => {
    try {
      await createUser(data);
      alert("สร้างผู้ใช้สำเร็จ");
      reset();
      onUserCreated();
    } catch (error) {
      showToast("เกิดข้อผิดพลาดในการสร้างผู้ใช้" + error);
    }
  };

  return (
    <>
      <Form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-md mx-auto p-6 bg-white rounded shadow"
      >
        <FormItem>
          <FormLabel htmlFor="username">{UserField.Username}</FormLabel>
          <FormControl>
            <Input
              id="username"
              type="text"
              placeholder={`ປ້ອນ ${UserField.Username}`}
              {...register("username")}
              className={errors.username ? "border-red-500" : ""}
            />
          </FormControl>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="email">{UserField.Email}</FormLabel>
          <FormControl>
            <Input
              id="email"
              type="email"
              placeholder={`ປ້ອນ ${UserField.Email}`}
              {...register("email")}
              className={errors.email ? "border-red-500" : ""}
            />
          </FormControl>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="password">{UserField.Password}</FormLabel>
          <FormControl>
            <Input
              id="password"
              type="password"
              placeholder={`ປ້ອນ ${UserField.Password}`}
              {...register("password")}
              className={errors.password ? "border-red-500" : ""}
            />
          </FormControl>
        </FormItem>
        <FormItem>
          <FormLabel htmlFor="confirmPassword">
            {UserField.ConfirmPassword}
          </FormLabel>
          <FormControl>
            <Input
              id="confirmPassword"
              type="password"
              placeholder={`ປ້ອນ ${UserField.ConfirmPassword}`}
              {...register("confirmPassword")}
              className={errors.confirmPassword ? "border-red-500" : ""}
            />
          </FormControl>
        </FormItem>
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "ກຳລັງບັນທຶກຂໍ້ມູນ" : "ເຂົ້າລະບົບ"}
        </Button>
      </Form>
    </>
  );
}
