import type { UserSchemaType } from "../schema/user.schema";

 export async function createUser(data: UserSchemaType): Promise<UserSchemaType> {
  try {
    const res = await fetch("/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.message || "ไม่สามารถสร้างผู้ใช้ได้");
    }

    const result: UserSchemaType = await res.json();
    return result;
  } catch (error) {
    console.error("เกิดข้อผิดพลาดในการสร้างผู้ใช้:", error);
    throw error;
  }
}
