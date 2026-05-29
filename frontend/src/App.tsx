import { useEffect, useState } from "react";
import axios from "axios";
import {
  Search,
  User,
  Mail,
  Phone,
  GraduationCap,
  Hash,
  RotateCcw,
  Save,
} from "lucide-react";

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

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);

  const [suggestions, setSuggestions] = useState<UserData[]>([]);

  const [form, setForm] = useState<UserData>({
    tracking_id: "",
    name: "",
    email: "",
    phone: "",
    qualification: "",
  });

  // LIVE SEARCH
  useEffect(() => {

    const fetchSuggestions = async () => {

      try {

        if (!search.trim()) {

          setSuggestions([]);
          return;
        }

        const response = await axios.get(
          `http://localhost:5000/search?query=${search}`
        );

        setSuggestions(response.data);

      } catch (error) {

        console.log(error);
      }
    };

    const timeout = setTimeout(() => {
      fetchSuggestions();
    }, 300);

    return () => clearTimeout(timeout);

  }, [search]);

  // SELECT USER
  const selectUser = (user: UserData) => {

    setForm(user);

    // CLEAR SEARCH FIELD
    setSearch("");

    // HIDE DROPDOWN
    setSuggestions([]);
  };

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

      resetForm();

    } catch (error) {

      console.log(error);

      alert("Update failed");

    } finally {

      setLoading(false);
    }
  };

  // RESET FORM
  const resetForm = () => {

    setSearch("");

    setSuggestions([]);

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

      {/* BACKGROUND GLOW */}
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
              Search and edit user details instantly
            </p>
          </div>

        </div>

        {/* SEARCH FIELD */}
        <div style={{ position: "relative" }}>

          <div style={inputWrapper}>

            <Search size={18} color="#6b7280" />

            <input
              type="text"
              placeholder="Search by name, email, phone or tracking ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={modernInput}
            />

          </div>

          {/* MODERN DROPDOWN */}
          {suggestions.length > 0 && (

            <div style={dropdownStyle}>

              {suggestions.map((user, index) => (

                <div
                  key={index}
                  onClick={() => selectUser(user)}
                  style={dropdownItem}
                >

                  {/* LEFT */}
                  <div style={dropdownLeft}>

                    <div style={avatarStyle}>
                      {user.name.charAt(0)}
                    </div>

                    <div>

                      <div style={dropdownName}>
                        {user.name}
                      </div>

                      <div style={dropdownPhone}>
                        {user.phone}
                      </div>

                    </div>

                  </div>

                  {/* RIGHT */}
                  <div style={dropdownRight}>

                    <div style={dropdownEmail}>
                      {user.email}
                    </div>

                    <div style={dropdownQualification}>
                      {user.qualification}
                    </div>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* FORM FIELDS */}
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

          <div style={trackingWrapper}>

            <Hash size={18} color="#6b7280" />

            <input
              type="text"
              placeholder="Tracking ID"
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
          >

            <Save size={17} />

            {loading ? "Saving..." : "Save User"}

          </button>

        </div>

      </div>

    </div>
  );
}

// REUSABLE INPUT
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
  background:
    "linear-gradient(135deg, #eef2ff 0%, #f8fafc 100%)",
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
  background:
    "linear-gradient(135deg, #6366f1, #8b5cf6)",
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
  transition: "0.2s",
};

const modernInput: React.CSSProperties = {
  width: "100%",
  border: "none",
  outline: "none",
  background: "transparent",
  fontSize: "15px",
  color: "#111827",
};

const dropdownStyle: React.CSSProperties = {
  position: "absolute",
  top: "68px",
  left: 0,
  right: 0,
  background: "rgba(255,255,255,0.96)",
  backdropFilter: "blur(14px)",
  border: "1px solid #e5e7eb",
  borderRadius: "18px",
  overflow: "hidden",
  zIndex: 9999,
  boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
  maxHeight: "280px",
  overflowY: "auto",
};

const dropdownItem: React.CSSProperties = {
  padding: "16px 18px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  cursor: "pointer",
  borderBottom: "1px solid #f3f4f6",
};

const dropdownLeft: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "14px",
};

const avatarStyle: React.CSSProperties = {
  width: "42px",
  height: "42px",
  borderRadius: "50%",
  background:
    "linear-gradient(135deg, #6366f1, #8b5cf6)",
  color: "white",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  fontWeight: 700,
};

const dropdownRight: React.CSSProperties = {
  textAlign: "right",
};

const dropdownName: React.CSSProperties = {
  fontWeight: 600,
  color: "#111827",
};

const dropdownPhone: React.CSSProperties = {
  fontSize: "12px",
  color: "#6b7280",
  marginTop: "3px",
};

const dropdownEmail: React.CSSProperties = {
  fontSize: "13px",
  color: "#374151",
};

const dropdownQualification: React.CSSProperties = {
  fontSize: "12px",
  color: "#9ca3af",
  marginTop: "3px",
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
  background:
    "linear-gradient(135deg, #10b981, #059669)",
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