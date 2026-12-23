import { useTranslation } from "react-i18next"


function Profile() {
    const { t, i18n } = useTranslation("server")

    return (
        <button
            id="profile-btn">
            <i className="bi bi-person-gear icon"/>
            {t("your-profile")}
        </button>
    )
}

export default Profile
