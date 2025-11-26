import { Col, Row ,Typography,Flex, Table, Button, message, Modal, Form, Input, DatePicker} from "antd";
import type { TableProps } from 'antd';
import { useEffect, useState } from "react";
import { createUser, getListProfile, getUserById } from "../../services/profile";
import type { GetListProfile, CreateProfile} from "../../types/profile";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";
const { Title } = Typography;
const { TextArea } = Input;

const dateFormat = 'DD/MM/YYYY';

export default function Profile() {
    const [form] = Form.useForm();
    const [data, setData] = useState<GetListProfile[]>([]);
    const [loading, setLoading] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [isViewMode, setIsViewMode] = useState(false);
    const handleView = (id: string) => {
        getUserById(id).then((data: any) => {
            form.setFieldsValue({
                first_name: data.first_name,
                last_name: data.last_name,
                date_of_birth: data.date_of_birth
                    ? dayjs(data.date_of_birth)
                    : null,
                age: data.age,
                address: data.address,
            });
        }).catch((error: Error) => {
            message.error(error.message);
        });
        setIsViewMode(true);
        setModalOpen(true);
    }

    const handleCreate = () => {
        setIsViewMode(false);
        setModalOpen(true);
        form.resetFields();
    }

    const handleDateChange = (date: dayjs.Dayjs | null) => {
        if (!date) {
            form.setFieldsValue({ age: undefined });
            return;
        }
        const age = dayjs().diff(date, "year");
        form.setFieldsValue({ age });
    };

    const onFinish = (values: any) => {
        const payload: CreateProfile = {
            first_name: values.first_name,
            last_name: values.last_name,
            date_of_birth: values.date_of_birth
                ? values.date_of_birth.format(dateFormat)
                : "",
            age: Number(values.age),
            address: values.address,
        };
      
        createUser(payload).then(() => {
            setModalOpen(false);
            form.resetFields();
            getListProfile().then((data) => {
                setData(data);
            }).catch((error) => {
                message.error(error.message);
            });
        }).catch((error: Error) => {
            message.error(error.message);
        });
    };

    const onFinishFailed = () => {
        message.error("กรุณาใส่ข้อมูลให้ครบถ้วน");
    };
    const columns: TableProps<GetListProfile>['columns'] = [
        {
          title: 'First Name',
          dataIndex: 'first_name',
          key: 'first_name',
        },
        {
          title: 'Last Name',
          dataIndex: 'last_name',
          key: 'last_name',
        },
        {
          title: 'Age',
          dataIndex: 'age',
          key: 'age',
        },
        {
          title: 'Address',
          dataIndex: 'address',
          key: 'address',
        },
        {
          title: 'Action',
          key: 'action',
          width: 100,
          render: (record: GetListProfile) => (
            <Flex gap="small" align="center" justify="center" wrap>
              <Button type="primary" onClick={() => handleView(record.id)}>View</Button>
            </Flex>
          ),
        },
      ];

    useEffect(() => {
        setLoading(true);
        getListProfile().then((data) => {
            setData(data);
            setLoading(false);
        }).catch((error) => {
            message.error(error.message);
        });
    }, []);

    return(
        <>
        <Row gutter={[16, 16]}>
            <Col span={24}>
            <Flex gap="middle" align="center" justify="left" wrap>
                <Title level={1} style={{ textAlign: "center" }}>List Users</Title>
            </Flex>
            </Col>
            <Col span={24}>
                <Flex gap="middle" align="center" justify="end" wrap>
                <Button type="primary"  size="large" onClick={handleCreate}>Create</Button>
                </Flex>
            </Col>
            <Col span={24}>
                <Table<GetListProfile> 
                    loading={loading}
                    size="large"
                    bordered
                    columns={columns as ColumnsType<GetListProfile>} 
                    dataSource={data}
                    pagination={false}
                />
            </Col>

            <Modal
                open={modalOpen}
                onCancel={() => setModalOpen(false)}
                onOk={() => (isViewMode ? setModalOpen(false) : form.submit())}
                okText={isViewMode ? "Close" : "Save"}
                cancelButtonProps={{ style: isViewMode ? { display: "none" } : {} }}
            >
                <Form
                    layout="vertical"
                    style={{ maxWidth: 600, marginTop: 16 }}
                    form={form}
                    onFinish={onFinish}
                    onFinishFailed={onFinishFailed}
                >
                    <Form.Item label="ชื่อ - นามสกุล" required>
                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item
                                    name="first_name"
                                    style={{ marginBottom: 0 }}
                                    rules={[{ required: true, message: "กรุณากรอกชื่อ" }]}
                                >
                                    <Input placeholder="ชื่อ" disabled={isViewMode} />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item
                                    name="last_name"
                                    style={{ marginBottom: 0 }}
                                    rules={[{ required: true, message: "กรุณากรอกนามสกุล" }]}
                                >
                                    <Input placeholder="นามสกุล" disabled={isViewMode} />
                                </Form.Item>
                            </Col>
                        </Row>
                    </Form.Item>
                    <Form.Item
                        label="วันเกิด"
                        name="date_of_birth"
                        required
                        rules={[{ required: true, message: "กรุณาเลือกวันเกิด" }]}
                    >
                        <DatePicker
                            format={dateFormat}
                            style={{ width: "100%" }}
                            onChange={handleDateChange}
                            disabled={isViewMode}
                        />
                    </Form.Item>
                    <Form.Item
                        label="Age"
                        name="age"
                        required
                        rules={[{ required: true, message: "กรุณาตรวจสอบอายุ" }]}
                    >
                        <Input type="number" disabled={isViewMode} />
                    </Form.Item>
                    <Form.Item
                        label="Address"
                        name="address"
                        required
                        rules={[{ required: true, message: "กรุณากรอกที่อยู่" }]}
                    >
                        <TextArea disabled={isViewMode} />
                    </Form.Item>
                </Form>
            </Modal>
        </Row>
        </>
    );
}