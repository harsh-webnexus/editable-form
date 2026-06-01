import { useEffect, useState } from "react";
import axios from "axios";
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  Hash,
  RotateCcw,
  Save,
} from "lucide-react";

import { useParams } from "react-router-dom";

interface UserData {
  tracking_id: string;
  name: string;
  email: string;
  phone: string;
  qualification: string;
}

interface InputFieldProps {
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

function App() {

  const { trackingId } = useParams();

  

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<UserData>({
    tracking_id: "",
    name: "",
    email: "",
    phone: "",
    qualification: "",
  });

  // FETCH USER USING URL
  useEffect(() => {

    const fetchUser = async () => {

      try {

        if (!trackingId) return;

        setLoading(true);

        const response = await axios.get(
          `http://localhost:5000/user/${trackingId}`
        );

        setForm(response.data);

      } catch (error) {

        console.log(error);

        alert("User not found");

      } finally {

        setLoading(false);
      }
    };

    fetchUser();

  }, [trackingId]);

  // UPDATE USER
  const updateUser = async () => {

    try {

      setLoading(true);

      await axios.put(
        `http://localhost:5000/user/${form.tracking_id}`,
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          qualification: form.qualification,
        }
      );

      alert("User updated successfully");

      // CLEAR FORM AFTER SAVE
      setForm({
        tracking_id: "",
        name: "",
        email: "",
        phone: "",
        qualification: "",
      });

      window.location.href =
      "https://docs.google.com/spreadsheets/d/16monZ9hmK5UlTd8N8NLCHPjmrE5kqkfEDvTJXJbh6Lg/edit?gid=0#gid=0";

    } catch (error) {

      console.log(error);

      alert("Update failed");

    } finally {

      setLoading(false);
    }
  };

  // RESET FORM
  const resetForm = () => {

    setForm({
      tracking_id: "",
      name: "",
      email: "",
      phone: "",
      qualification: "",
    });
  };

  return (

    <div style={pageStyle}>

      <div style={glow1}></div>

      <div style={glow2}></div>

      <div style={cardStyle}>

        {/* HEADER */}
        <div style={headerStyle}>

          <div style={iconWrapper}>
            <User size={28} color="#ffffff" />
          </div>

          <div>

            <h1 style={titleStyle}>
              User Management
            </h1>

            <p style={subtitleStyle}>
              Edit user details instantly
            </p>

          </div>

        </div>

        {/* FORM */}
        <div style={formGrid}>

          <InputField
            icon={<User size={18} />}
            placeholder="Enter full name"
            value={form.name}
            onChange={(value) =>
              setForm({
                ...form,
                name: value,
              })
            }
          />

          <InputField
            icon={<Mail size={18} />}
            placeholder="Enter email address"
            value={form.email}
            onChange={(value) =>
              setForm({
                ...form,
                email: value,
              })
            }
          />

          <InputField
            icon={<Phone size={18} />}
            placeholder="Enter phone number"
            value={form.phone}
            onChange={(value) =>
              setForm({
                ...form,
                phone: value,
              })
            }
          />

          <InputField
            icon={<GraduationCap size={18} />}
            placeholder="Enter qualification"
            value={form.qualification}
            onChange={(value) =>
              setForm({
                ...form,
                qualification: value,
              })
            }
          />

          {/* TRACKING ID */}
          <div style={trackingWrapper}>

            <Hash size={18} color="#6b7280" />

            <input
              type="text"
              value={form.tracking_id}
              readOnly
              style={{
                ...modernInput,
                background: "#f9fafb",
                cursor: "not-allowed",
              }}
            />

          </div>

        </div>

        {/* BUTTONS */}
        <div style={buttonContainer}>

          <button
            onClick={resetForm}
            style={resetButton}
          >

            <RotateCcw size={17} />

            Reset Fields

          </button>

          <button
            onClick={updateUser}
            style={saveButton}
            disabled={loading}
          >

            <Save size={17} />

            {loading ? "Saving..." : "Save User"}

          </button>

        </div>

      </div>

    </div>
  );
}

// REUSABLE INPUT FIELD
function InputField({
  icon,
  placeholder,
  value,
  onChange,
}: InputFieldProps) {

  return (

    <div style={inputWrapper}>

      <div style={{ color: "#6b7280" }}>
        {icon}
      </div>

      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={modernInput}
      />

    </div>
  );
}

// STYLES

const pageStyle: React.CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #eef2ff 0%, #f8fafc 100%)",
  position: "relative",
  overflow: "hidden",
  padding: "20px",
};

const glow1: React.CSSProperties = {
  position: "absolute",
  width: "300px",
  height: "300px",
  borderRadius: "50%",
  background: "#6366f1",
  filter: "blur(120px)",
  opacity: 0.15,
  top: "-100px",
  left: "-100px",
};

const glow2: React.CSSProperties = {
  position: "absolute",
  width: "300px",
  height: "300px",
  borderRadius: "50%",
  background: "#8b5cf6",
  filter: "blur(120px)",
  opacity: 0.12,
  bottom: "-100px",
  right: "-100px",
};

const cardStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: "620px",
  background: "rgba(255,255,255,0.85)",
  backdropFilter: "blur(18px)",
  border: "1px solid rgba(255,255,255,0.4)",
  borderRadius: "28px",
  padding: "32px",
  boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
  position: "relative",
  zIndex: 2,
};

const headerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
  marginBottom: "28px",
};

const iconWrapper: React.CSSProperties = {
  width: "58px",
  height: "58px",
  borderRadius: "18px",
  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const titleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "28px",
  fontWeight: 700,
  color: "#111827",
};

const subtitleStyle: React.CSSProperties = {
  margin: "4px 0 0 0",
  color: "#6b7280",
  fontSize: "14px",
};

const inputWrapper: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  background: "#ffffff",
  border: "1px solid #e5e7eb",
  borderRadius: "16px",
  padding: "0 16px",
  height: "58px",
};

const modernInput: React.CSSProperties = {
  width: "100%",
  border: "none",
  outline: "none",
  background: "transparent",
  fontSize: "15px",
  color: "#111827",
};

const formGrid: React.CSSProperties = {
  display: "grid",
  gap: "16px",
  marginTop: "24px",
};

const trackingWrapper: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  background: "#f9fafb",
  border: "1px solid #e5e7eb",
  borderRadius: "16px",
  padding: "0 16px",
  height: "58px",
};

const buttonContainer: React.CSSProperties = {
  display: "flex",
  gap: "14px",
  marginTop: "28px",
};

const saveButton: React.CSSProperties = {
  flex: 1,
  height: "56px",
  border: "none",
  borderRadius: "16px",
  background: "linear-gradient(135deg, #10b981, #059669)",
  color: "white",
  fontSize: "15px",
  fontWeight: 600,
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
};

const resetButton: React.CSSProperties = {
  flex: 1,
  height: "56px",
  border: "1px solid #d1d5db",
  borderRadius: "16px",
  background: "#ffffff",
  color: "#374151",
  fontSize: "15px",
  fontWeight: 600,
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
};

export default App;