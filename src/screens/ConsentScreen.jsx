import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { COLORS } from "../data.js";
import { supabase } from "../supabase.js";
import { useRater } from "../RaterContext.jsx";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[6-9]\d{9}$/;

const inputStyle = (focused) => ({
  width: "100%",
  boxSizing: "border-box",
  border: `1.5px solid ${focused ? COLORS.orange : "#E5E7EB"}`,
  borderRadius: 10,
  padding: "11px 14px",
  fontSize: 14,
  outline: "none",
  transition: "border-color 0.15s",
  fontFamily: "inherit",
});

function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ fontSize: 12, fontWeight: 700, color: COLORS.black, display: "block", marginBottom: 6 }}>
        {label}
      </label>
      {children}
      {error && (
        <div style={{ color: "#DC2626", fontSize: 12, marginTop: 4 }}>{error}</div>
      )}
    </div>
  );
}

export default function ConsentScreen() {
  const navigate = useNavigate();
  const { setRaterId, setRaterInfo } = useRater();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [agree, setAgree] = useState(false);
  const [focusField, setFocusField] = useState("");
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const errs = {};
    if (!name.trim()) errs.name = "Please enter your full name.";
    if (!EMAIL_RE.test(email.trim())) errs.email = "Please enter a valid email address.";
    if (!PHONE_RE.test(phone.trim())) errs.phone = "Enter a valid 10-digit number starting with 6-9.";
    const ageNum = Number(age);
    if (!age || !Number.isFinite(ageNum) || ageNum < 18) errs.age = "You must be 18 or older.";
    if (!agree) errs.consent = "Please agree to the consent statement to continue.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit() {
    setSubmitError("");
    if (!validate()) return;

    setSubmitting(true);
    const info = { name: name.trim(), email: email.trim(), phone: phone.trim(), age: Number(age) };
    const { data, error } = await supabase
      .from("raters")
      .insert({ ...info, consent: true })
      .select()
      .single();

    setSubmitting(false);

    if (error) {
      setSubmitError("Couldn't save your details. Check your connection and try again.");
      return;
    }

    setRaterId(data.id);
    setRaterInfo(info);
    navigate("/rate/0");
  }

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, padding: "24px 16px" }}>
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 48 }}>🪔</div>
          <h1 style={{ color: COLORS.orange, fontWeight: 800, fontSize: 28, margin: "8px 0 4px" }}>
            FestiveScript
          </h1>
          <p style={{ color: COLORS.gray, fontSize: 14, margin: 0 }}>
            Help us find which AI makes the best festive poster for Indian shops
          </p>
        </div>

        <div
          style={{
            background: COLORS.white,
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
          }}
        >
          {[
            ["🖼️", "See 4 AI-generated festive posters side by side"],
            ["👆", "Tap the one that looks best for the shop"],
            ["⚡", "8 quick sets — done in under 3 minutes"],
          ].map(([icon, text], i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: i < 2 ? 12 : 0,
              }}
            >
              <span style={{ fontSize: 20 }}>{icon}</span>
              <span style={{ fontSize: 14, color: COLORS.black }}>{text}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            background: COLORS.white,
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
          }}
        >
          <Field label="Full name" error={errors.name}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onFocus={() => setFocusField("name")}
              onBlur={() => setFocusField("")}
              style={inputStyle(focusField === "name")}
            />
          </Field>
          <Field label="Email address" error={errors.email}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocusField("email")}
              onBlur={() => setFocusField("")}
              style={inputStyle(focusField === "email")}
            />
          </Field>
          <Field label="WhatsApp number" error={errors.phone}>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onFocus={() => setFocusField("phone")}
              onBlur={() => setFocusField("")}
              style={inputStyle(focusField === "phone")}
            />
          </Field>
          <Field label="Age" error={errors.age}>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              onFocus={() => setFocusField("age")}
              onBlur={() => setFocusField("")}
              style={inputStyle(focusField === "age")}
            />
          </Field>
        </div>

        <div
          style={{
            background: "#FFF7ED",
            border: `1.5px solid ${COLORS.orangeLight}`,
            borderRadius: 16,
            padding: 20,
            marginBottom: 20,
          }}
        >
          <p style={{ fontSize: 13, color: COLORS.black, margin: "0 0 12px", lineHeight: 1.5 }}>
            I confirm that I am 18 years or older. I voluntarily participated in this evaluation.
            I consent to my name, email, and responses/ratings being included in this assignment
            submission for hiring evaluation purposes.
          </p>
          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              style={{ accentColor: COLORS.orange, width: 16, height: 16 }}
            />
            I agree to the above
          </label>
          {errors.consent && (
            <div style={{ color: "#DC2626", fontSize: 12, marginTop: 6 }}>{errors.consent}</div>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={submitting}
          style={{
            width: "100%",
            background: COLORS.orange,
            color: COLORS.white,
            fontWeight: 800,
            border: "none",
            borderRadius: 14,
            padding: 16,
            fontSize: 15,
            cursor: submitting ? "default" : "pointer",
            opacity: submitting ? 0.7 : 1,
            transition: "background 0.15s",
          }}
        >
          {submitting ? "Saving..." : "Start rating →"}
        </button>

        {submitError && (
          <div style={{ color: "#DC2626", fontSize: 13, marginTop: 10, textAlign: "center" }}>
            {submitError}
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: 28 }}>
          <button
            onClick={() => navigate("/admin")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              background: COLORS.white,
              color: COLORS.orangeDark,
              border: `1.5px solid ${COLORS.orangeLight}`,
              borderRadius: 999,
              padding: "10px 20px",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
              boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
              transition: "background 0.15s, border-color 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#FFF7ED";
              e.currentTarget.style.borderColor = COLORS.orange;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = COLORS.white;
              e.currentTarget.style.borderColor = COLORS.orangeLight;
            }}
          >
            🔒 Admin Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
