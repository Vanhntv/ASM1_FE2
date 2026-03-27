import { Button, Form, Input, Select, message } from "antd";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

function EditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();

  const mutation = useMutation({
    mutationFn: async (values: any) => {
      await axios.put(`http://localhost:3000/books/${id}`, values);
    },
    onSuccess: () => {
      message.success("thanh cong");
      navigate("/list");
    },
    onError: () => {
      message.error("loi");
    },
  });

  const onFinish = (values: any) => {
    console.log("submit:", values);
    mutation.mutate({
      ...values,
      quantity: Number(values.quantity),
    });
  };

  const { data } = useQuery({
    queryKey: ["book", id],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:3000/books/${id}`);
      return res.data;
    },
  });

  useEffect(() => {
    if (data) {
      form.setFieldsValue(data);
    }
  }, [data, form]);

  const validateQuantity = (_: any, value: any) => {
    if (value === undefined || value === "") {
      return Promise.reject("khong duoc de trong");
    }
    return Promise.resolve();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Sửa</h1>

      <Form form={form} layout="vertical" onFinish={onFinish}>
        {/* title */}
        <Form.Item
          label="title"
          name="title"
          rules={[
            { required: true, message: "khong duoc de trong" },
            { min: 5, message: "toi thieu 5 ky tu" },
          ]}
        >
          <Input />
        </Form.Item>

        {/* quantity */}
        <Form.Item
          label="quantity"
          name="quantity"
          rules={[
            { required: true, message: "khong duoc de trong" },
            { validator: validateQuantity },
          ]}
        >
          <Input />
        </Form.Item>

        {/* coverImage */}
        <Form.Item
          label="coverImage"
          name="coverImage"
          rules={[{ required: true, message: "khong duoc de trong" }]}
        >
          <Input />
        </Form.Item>

        {/* genre */}
        <Form.Item
          label="genre"
          name="genre"
          rules={[{ required: true, message: "Chọn thể loại" }]}
        >
          <Select
            placeholder="Chọn danh mục"
            options={[
              { label: "Tiểu thuyết", value: "Tiểu thuyết" },
              { label: "Khoa học", value: "Khoa học" },
              { label: "Lịch sử", value: "Lịch sử" },
            ]}
          />
        </Form.Item>

        <Button type="primary" htmlType="submit" loading={mutation.isPending}>
          Cập nhật
        </Button>
      </Form>
    </div>
  );
}

export default EditPage;
