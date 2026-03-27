import { Button, Form, Input, Select } from "antd";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddPage() {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (values: any) => {
      await axios.post("http://localhost:3000/books", values);
    },
    onSuccess: () => {
      navigate("/list");
    },
  });

  const onFinish = (values: any) => {
    mutation.mutate({
      ...values,
      quantity: Number(values.quantity),
    });
  };

  // custom validate quantity >= 0
  const validateQuantity = (_: any, value: any) => {
    if (value === undefined || value === "") {
      return Promise.reject("khong duoc de trong");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Thêm mới</h1>

      <Form layout="vertical" onFinish={onFinish}>
        {/* title */}
        <Form.Item
          label="title"
          name="title"
          rules={[
            { required: true, message: "khong duoc de trong!" },
            { min: 5, message: "toi thieu 5 ky tu" },
          ]}
        >
          <Input />
        </Form.Item>

        {/* quantity */}
        <Form.Item
          label="quantity"
          name="quantity"
          rules={[{ validator: validateQuantity }]}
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

        {/* genre (select, không dùng input text) */}
        <Form.Item
          label="genre"
          name="genre"
          rules={[{ required: true, message: "chọn thể loại" }]}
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
          Submit
        </Button>
      </Form>
    </div>
  );
}

export default AddPage;
