import { Form, Input, Button, Toast, Card } from "antd-mobile";
import { UserOutline, LockOutline, EyeInvisibleOutline, EyeOutline } from "antd-mobile-icons";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchLogin } from "@/store/modules/user"; 
import { useState } from "react";
import "./index.scss";

function Login() {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false); // 控制密码可见性

  const onFinish = async (values) => {
    try {
      setLoading(true);
      await dispatch(fetchLogin(values)).unwrap();
      
      Toast.show({
        content: "登录成功",
        icon: "success",
        duration: 1500,
      });
      
      setTimeout(() => {
        navigate("/");
      }, 300);
    } catch (error) {
      console.log(error?.message || "登录失败，请重试")
      Toast.show({
        content: error?.message || "登录失败，请重试",
        icon: "fail",
      });
    } finally {
      setLoading(false);
    }
  };

  // 切换密码可见性
  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  return (
    <div className="login-page">
      <Card className="login-card">
        <div className="login-header">
          <h2>登录</h2>
          <p>请输入您的账号和密码</p>
        </div>

        {/* 测试账号提示 */}
        <div className="test-accounts">
          <p className="test-accounts-title">测试账号列表</p>
          <div className="test-accounts-list">
            <div className="test-accounts-item">
              <span className="test-accounts-label">用户名：</span>
              <code className="test-accounts-value">emilys</code>
              <span className="test-accounts-label">密码：</span>
              <code className="test-accounts-value">emilyspass</code>
            </div>
            <div className="test-accounts-item">
              <span className="test-accounts-label">用户名：</span>
              <code className="test-accounts-value">michaelw</code>
              <span className="test-accounts-label">密码：</span>
              <code className="test-accounts-value">michaelwpass</code>
            </div>
            <div className="test-accounts-item">
              <span className="test-accounts-label">用户名：</span>
              <code className="test-accounts-value">sophiab</code>
              <span className="test-accounts-label">密码：</span>
              <code className="test-accounts-value">sophiabpass</code>
            </div>
          </div>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          footer={
            <Button 
              block 
              color="primary" 
              type="submit" 
              size="large"
              loading={loading}
            >
              登录
            </Button>
          }
        >
          <Form.Item
            name="username"
            label="用户名"
            rules={[{ required: true, message: "请输入用户名" }]}
          >
            <Input placeholder="请输入用户名" prefix={<UserOutline />} />
          </Form.Item>
          <Form.Item
            name="password"
            label="密码"
            rules={[
              { required: true, message: "请输入密码" },
              { min: 6, message: "密码至少6位" },
            ]}
          >
            <div className="password-input-wrapper">
              <Input
                type={passwordVisible ? "text" : "password"}
                placeholder="请输入密码"
                prefix={<LockOutline />}
              />
              <span 
                className="password-toggle-icon"
                onClick={togglePasswordVisibility}
              >
                {passwordVisible ? <EyeInvisibleOutline /> : <EyeOutline />}
              </span>
            </div>
          </Form.Item>
          <Form.Item>
            <div className="login-extra">
              <a href="#">忘记密码？</a>
              <a href="#">注册账号</a>
            </div>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

export default Login;
