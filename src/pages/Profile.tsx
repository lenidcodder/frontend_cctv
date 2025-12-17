import { User, Mail, Lock, Moon, LogOut } from "lucide-react";
import { useState } from "react";
import Title from "../components/Title";
import SettingField from "../components/SettingField";
import "../styles/profile.css";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("Janko Hrasko");
  const [email, setEmail] = useState("janko.hrasko@tuke.sk");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);

  return (
    <div className="profile-container">
      <Title titleLabel="Profile" titleIcon={User} buttonLabel="Log out" buttonIcon={LogOut} onClick={() => navigate("/")}/>

      <div className="settings-container">
        <SettingField
          icon={<User />}
          label="Full Name"
          description="Your full name as it will appear on your profile"
          value={fullName}
          onChange={setFullName}
        />

        <SettingField
          icon={<Mail />}
          label="Email Address"
          description="The email address associated with your account"
          value={email}
          onChange={setEmail}
        />

        <SettingField
          icon={<Lock/>}
          label="Email Notifications"
          description="Receive email updates about your account activity"
          toggle={{ enabled: emailNotifications, onToggle: () => setEmailNotifications(!emailNotifications) }}
        />

        <SettingField
          icon={<Moon  />}
          label="Dark Mode"
          description="Switch between light and dark theme"
          toggle={{ enabled: darkMode, onToggle: () => setDarkMode(!darkMode) }}
        />

        <SettingField
          icon={<Lock />}
          label="Two-Factor Authentication"
          description="Add an extra layer of security to your account"
          toggle={{ enabled: twoFactor, onToggle: () => setTwoFactor(!twoFactor) }}
        />
      </div>
    </div>
  );
}
